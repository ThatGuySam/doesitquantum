#define _GNU_SOURCE
#include <arpa/inet.h>
#include <errno.h>
#include <fcntl.h>
#include <poll.h>
#include <signal.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <strings.h>
#include <sys/stat.h>
#include <time.h>
#include <unistd.h>

#include <openssl/err.h>
#include <openssl/pem.h>
#include <openssl/rand.h>
#include <openssl/ssl.h>
#include <openssl/x509v3.h>

#if OPENSSL_VERSION_NUMBER < 0x30500000L
#error OpenSSL 3.5 or later is required
#endif

enum {
    NETWORK_TIMEOUT_MS = 5000, STATUS_LINE_LIMIT = 1024,
    CA_FILE_LIMIT = 1024 * 1024, OBSERVATION_FD = 3
};

struct observation {
    const char *outcome;
    const char *group_source;
    const char *resumption;
    bool tls13;
    int group;
    int signature;
    int cipher;
    int status;
};

struct named_id { const char *name; int id; };

static int negotiated_group(SSL *ssl)
{
    const char *name = SSL_get0_group_name(ssl);
    if (name && strcasecmp(name, "x25519") == 0)
        return 29;
    if (name && strcmp(name, "X25519MLKEM768") == 0)
        return 4588;
    return 0;
}

static int peer_signature(SSL *ssl)
{
    static const struct named_id schemes[] = {
        {"ecdsa_secp256r1_sha256", 0x0403}, {"ecdsa_secp384r1_sha384", 0x0503},
        {"ecdsa_secp521r1_sha512", 0x0603}, {"rsa_pss_rsae_sha256", 0x0804},
        {"rsa_pss_rsae_sha384", 0x0805}, {"rsa_pss_rsae_sha512", 0x0806},
        {"ed25519", 0x0807}, {"ed448", 0x0808}, {"rsa_pss_pss_sha256", 0x0809},
        {"rsa_pss_pss_sha384", 0x080a}, {"rsa_pss_pss_sha512", 0x080b},
    };
    const char *name = NULL;
    if (SSL_get0_peer_signature_name(ssl, &name) != 1 || !name)
        return 0;
    for (size_t i = 0; i < sizeof(schemes) / sizeof(schemes[0]); ++i)
        if (strcmp(name, schemes[i].name) == 0)
            return schemes[i].id;
    return 0;
}

static int verify_peer(int preverified, X509_STORE_CTX *store)
{
    SSL *ssl = X509_STORE_CTX_get_ex_data(store, SSL_get_ex_data_X509_STORE_CTX_idx());
    struct observation *result = ssl ? SSL_get_app_data(ssl) : NULL;
    if (!preverified && result && SSL_version(ssl) == TLS1_3_VERSION &&
        !SSL_session_reused(ssl)) {
        // Reached certificate verification on this connection, after key share processing.
        result->tls13 = true;
        result->group = negotiated_group(ssl);
        if (result->group)
            result->group_source = "\"openssl-verify-callback\"";
    }
    return preverified;
}

static bool alnum_ascii(unsigned char c)
{
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') ||
           (c >= '0' && c <= '9');
}

static bool valid_dns_name(const char *name)
{
    size_t len = strlen(name);
    if (len == 0 || len > 253)
        return false;
    size_t label = 0;
    for (size_t i = 0; i < len; ++i) {
        unsigned char c = (unsigned char)name[i];
        if (c == '.') {
            if (label == 0 || !alnum_ascii((unsigned char)name[i - 1]))
                return false;
            label = 0;
        } else {
            if (!alnum_ascii(c) && (c != '-' || label == 0))
                return false;
            if (++label > 63)
                return false;
        }
    }
    // Use a DNS SAN even when the TCP address is numeric.
    return label > 0 && alnum_ascii((unsigned char)name[len - 1]) &&
           strspn(name, "0123456789.") != len;
}

static int parse_port(const char *arg)
{
    size_t len = strlen(arg);
    if (len == 0 || len > 5 || strspn(arg, "0123456789") != len)
        return 0;
    int port = 0;
    while (*arg)
        port = 10 * port + (*arg++ - '0');
    return port <= 65535 ? port : 0;
}

static int no_password(char *buffer, int size, int writing, void *arg)
{
    (void)buffer;
    (void)size;
    (void)writing;
    (void)arg;
    return -1;
}

static bool load_ca_file(SSL_CTX *ctx, const char *path)
{
    int fd = open(path, O_RDONLY | O_NONBLOCK | O_CLOEXEC | O_NOCTTY);
    if (fd < 0)
        return false;
    struct stat input;
    if (fstat(fd, &input) != 0 || !S_ISREG(input.st_mode) ||
        input.st_size <= 0 || input.st_size > CA_FILE_LIMIT) {
        close(fd);
        return false;
    }

    char *bytes = malloc((size_t)input.st_size + 1);
    size_t size = 0;
    ssize_t count = -1;
    if (bytes) {
        size_t capacity = (size_t)input.st_size + 1;
        while (size < capacity && (count = read(fd, bytes + size, capacity - size)) > 0)
            size += (size_t)count;
    }
    close(fd);
    BIO *pem = count == 0 && size == (size_t)input.st_size ?
        BIO_new_mem_buf(bytes, (int)size) : NULL;
    STACK_OF(X509_INFO) *items = pem ? PEM_X509_INFO_read_bio(pem, NULL, no_password, NULL) : NULL;
    int entries = items ? sk_X509_INFO_num(items) : 0;
    bool loaded = entries > 0;
    for (int i = 0; loaded && i < entries; ++i) {
        X509_INFO *item = sk_X509_INFO_value(items, i);
        loaded = item->x509 && !item->x_pkey && !item->crl &&
            X509_STORE_add_cert(SSL_CTX_get_cert_store(ctx), item->x509) == 1;
    }
    sk_X509_INFO_pop_free(items, X509_INFO_free);
    BIO_free(pem);
    free(bytes);
    return loaded;
}

static long long monotonic_ms(void)
{
    struct timespec now;
    if (clock_gettime(CLOCK_MONOTONIC, &now) != 0)
        return -1;
    return (long long)now.tv_sec * 1000 + now.tv_nsec / 1000000;
}

static int remaining_ms(long long deadline)
{
    long long now = monotonic_ms();
    return now < 0 || now >= deadline ? 0 : (int)(deadline - now);
}

static bool wait_socket(int fd, short events, long long deadline)
{
    struct pollfd pfd = {.fd = fd, .events = events};
    int left;
    while ((left = remaining_ms(deadline)) > 0) {
        int ready = poll(&pfd, 1, left);
        if (ready > 0)
            return (pfd.revents & (events | POLLERR | POLLHUP)) != 0;
        if (ready == 0 || errno != EINTR)
            break;
    }
    return false;
}

static bool tcp_connect(int fd, const struct sockaddr_in *address, long long deadline)
{
    if (connect(fd, (const struct sockaddr *)address, sizeof(*address)) == 0)
        return true;
    if (errno != EINPROGRESS || !wait_socket(fd, POLLOUT, deadline))
        return false;
    int error = 0;
    socklen_t size = sizeof(error);
    return getsockopt(fd, SOL_SOCKET, SO_ERROR, &error, &size) == 0 && error == 0;
}

static bool retry_tls(SSL *ssl, int rc, long long deadline)
{
    // SSL_get_error must be the first OpenSSL call after the failed operation.
    switch (SSL_get_error(ssl, rc)) {
    case SSL_ERROR_WANT_READ: return wait_socket(SSL_get_fd(ssl), POLLIN, deadline);
    case SSL_ERROR_WANT_WRITE: return wait_socket(SSL_get_fd(ssl), POLLOUT, deadline);
    default: return false;
    }
}

static bool handshake(SSL *ssl, long long deadline)
{
    while (remaining_ms(deadline) > 0) {
        ERR_clear_error();
        int rc = SSL_connect(ssl);
        if (rc == 1)
            return true;
        if (!retry_tls(ssl, rc, deadline))
            break;
    }
    return false;
}

static bool send_request(SSL *ssl, const char *hostname, int port, long long deadline)
{
    char request[384];
    int size = snprintf(request, sizeof(request),
        "GET / HTTP/1.1\r\nHost: %s:%d\r\nConnection: close\r\n\r\n", hostname, port);
    if (size <= 0 || (size_t)size >= sizeof(request))
        return false;
    while (remaining_ms(deadline) > 0) {
        ERR_clear_error();
        // Without SSL_MODE_ENABLE_PARTIAL_WRITE, success covers the whole buffer.
        int rc = SSL_write(ssl, request, size);
        if (rc == size)
            return true;
        if (rc > 0 || !retry_tls(ssl, rc, deadline))
            break;
    }
    return false;
}

static int parse_status(const unsigned char *line, size_t size)
{
    if (size < 15 || memcmp(line, "HTTP/1.", 7) != 0 ||
        (line[7] != '0' && line[7] != '1') || line[8] != ' ' ||
        line[9] < '2' || line[9] > '5' || line[10] < '0' || line[10] > '9' ||
        line[11] < '0' || line[11] > '9' || line[12] != ' ' ||
        line[size - 2] != '\r')
        return 0;
    for (size_t i = 13; i < size - 2; ++i)
        if (line[i] != '\t' && (line[i] < ' ' || line[i] == 127))
            return 0;
    return (line[9] - '0') * 100 + (line[10] - '0') * 10 + (line[11] - '0');
}

static int read_status(SSL *ssl, long long deadline)
{
    unsigned char buffer[STATUS_LINE_LIMIT];
    size_t size = 0;
    while (size < sizeof(buffer) && remaining_ms(deadline) > 0) {
        ERR_clear_error();
        int rc = SSL_read(ssl, buffer + size, (int)(sizeof(buffer) - size));
        if (rc > 0) {
            unsigned char *lf = memchr(buffer + size, '\n', (size_t)rc);
            if (lf)
                return parse_status(buffer, (size_t)(lf - buffer) + 1);
            size += (size_t)rc;
        } else if (!retry_tls(ssl, rc, deadline)) {
            break;
        }
    }
    return 0;
}

static void do_request(SSL *ssl, int fd, const struct sockaddr_in *address,
                       const char *hostname, int port, struct observation *result,
                       long long deadline)
{
    result->outcome = "connect-failed";
    if (!tcp_connect(fd, address, deadline))
        return;

    if (!handshake(ssl, deadline)) {
        long verify_error = SSL_get_verify_result(ssl);
        if (verify_error != X509_V_OK && SSL_version(ssl) == TLS1_3_VERSION) {
            result->tls13 = true;
            result->outcome = verify_error == X509_V_ERR_HOSTNAME_MISMATCH ?
                "hostname-failed" : "trust-failed";
        } else {
            result->outcome = "handshake-failed";
        }
        return;
    }
    result->tls13 = true;
    result->outcome = "unsupported-session";
    if (SSL_session_reused(ssl)) {
        result->resumption = "resumed";
        return;
    }
    if (SSL_get_verify_result(ssl) != X509_V_OK || !SSL_get0_peer_certificate(ssl)) {
        result->outcome = "handshake-failed";
        result->tls13 = false;
        return;
    }

    result->resumption = "fresh";
    result->group = negotiated_group(ssl);
    if (result->group)
        result->group_source = "\"openssl-completed-handshake\"";
    result->signature = peer_signature(ssl);
    const SSL_CIPHER *cipher = SSL_get_current_cipher(ssl);
    if (cipher)
        result->cipher = SSL_CIPHER_get_protocol_id(cipher);

    result->outcome = "request-write-failed";
    if (!send_request(ssl, hostname, port, deadline))
        return;
    result->status = read_status(ssl, deadline);
    result->outcome = result->status ? "status-observed" : "response-status-unavailable";
}

static const char *json_number(int value, char buffer[8])
{
    if (!value)
        return "null";
    snprintf(buffer, 8, "%u", (unsigned int)(unsigned short)value);
    return buffer;
}

static bool same_file(int fd, const struct stat *target)
{
    struct stat info;
    return fstat(fd, &info) == 0 && info.st_dev == target->st_dev &&
           info.st_ino == target->st_ino;
}

static bool write_observation(const struct observation *result)
{
    struct stat target;
    if (fstat(OBSERVATION_FD, &target) != 0)
        return errno == EBADF; // Telemetry is opt-in via an inherited descriptor.
    int flags = fcntl(OBSERVATION_FD, F_GETFL);
    if (!S_ISREG(target.st_mode) || flags < 0 || (flags & O_ACCMODE) == O_RDONLY ||
        same_file(STDOUT_FILENO, &target) || same_file(STDERR_FILENO, &target))
        return false;

    time_t now = time(NULL);
    struct tm utc;
    char timestamp[24];
    if (now == (time_t)-1 || !gmtime_r(&now, &utc) ||
        strftime(timestamp, sizeof(timestamp), "%Y-%m-%dT%H:%M:%SZ", &utc) != 20)
        return false;
    unsigned char random_id[16];
    if (RAND_bytes(random_id, sizeof(random_id)) != 1)
        return false;
    char run_id[33];
    for (size_t i = 0; i < sizeof(random_id); ++i)
        snprintf(run_id + i * 2, 3, "%02x", (unsigned int)random_id[i]);

    char line[1024], group[8], signature[8], cipher[8], status[8];
    int size = snprintf(line, sizeof(line),
        "{\"schema_version\":1,\"producer\":\"diq-openssl-https\",\"producer_version\":1,"
        "\"method\":\"openssl-public-api\",\"openssl_version\":\"%u.%u.%u\","
        "\"observed_at\":\"%s\",\"run_id\":\"%s\",\"pid\":%ld,\"connection_id\":1,"
        "\"leg\":\"outbound\",\"registry\":\"iana-tls-parameters@2026-11-05\","
        "\"trust_policy\":\"explicit-ca-file-and-dns-san\",\"protocol\":%s,"
        "\"group_id\":%s,\"group_provenance\":\"%s\",\"group_source\":%s,"
        "\"signature_scheme_id\":%s,\"cipher_suite_id\":%s,\"resumption\":\"%s\",\"outcome\":\"%s\","
        "\"http_status\":%s}\n",
        OPENSSL_version_major(), OPENSSL_version_minor(), OPENSSL_version_patch(),
        timestamp, run_id, (long)getpid(), result->tls13 ? "\"TLSv1.3\"" : "null",
        json_number(result->group, group), result->group ? "current" : "unknown",
        result->group_source ? result->group_source : "null",
        json_number(result->signature, signature), json_number(result->cipher, cipher),
        result->resumption, result->outcome, json_number(result->status, status));
    return size > 0 && (size_t)size < sizeof(line) &&
           write(OBSERVATION_FD, line, (size_t)size) == size;
}

int main(int argc, char **argv)
{
    struct sockaddr_in address = {.sin_family = AF_INET};
    int port = argc == 6 ? parse_port(argv[2]) : 0;
    const char *groups = NULL;
    if (argc == 6) {
        if (strcmp(argv[5], "classical") == 0) groups = "X25519";
        if (strcmp(argv[5], "hybrid") == 0) groups = "X25519MLKEM768";
        if (strcmp(argv[5], "mixed") == 0) groups = "*X25519MLKEM768:*X25519";
    }
    if (port == 0 || !groups || inet_pton(AF_INET, argv[1], &address.sin_addr) != 1 ||
        !valid_dns_name(argv[3]) || argv[4][0] == '\0') {
        fputs("Usage: observe-https IPV4 PORT DNS_NAME CA_PEM classical|hybrid|mixed\n", stderr);
        return 2;
    }

    address.sin_port = htons((unsigned short)port);
    if (signal(SIGPIPE, SIG_IGN) == SIG_ERR || unsetenv("SSLKEYLOGFILE") != 0 ||
        !OPENSSL_init_ssl(OPENSSL_INIT_NO_LOAD_CONFIG, NULL))
        return 2;
    struct observation result = {.resumption = "unknown"};
    SSL_CTX *ctx = SSL_CTX_new(TLS_client_method());
    SSL *ssl = NULL;
    int fd = -1;
    int exit_code = 2;
    if (!ctx || !SSL_CTX_set_min_proto_version(ctx, TLS1_3_VERSION) ||
        !SSL_CTX_set_max_proto_version(ctx, TLS1_3_VERSION) ||
        !SSL_CTX_set1_groups_list(ctx, groups) ||
        !load_ca_file(ctx, argv[4]))
        goto done;
    SSL_CTX_set_verify(ctx, SSL_VERIFY_PEER, verify_peer);
    SSL_CTX_set_session_cache_mode(ctx, SSL_SESS_CACHE_OFF);
    SSL_CTX_set_options(ctx, SSL_OP_NO_TICKET);
    ssl = SSL_new(ctx);
    if (!ssl)
        goto done;
    SSL_set_hostflags(ssl, X509_CHECK_FLAG_NEVER_CHECK_SUBJECT | X509_CHECK_FLAG_NO_PARTIAL_WILDCARDS);
    if (!SSL_set_tlsext_host_name(ssl, argv[3]) || !SSL_set1_host(ssl, argv[3]) ||
        !SSL_set_app_data(ssl, &result))
        goto done;
    fd = socket(AF_INET, SOCK_STREAM | SOCK_NONBLOCK | SOCK_CLOEXEC, 0);
    long long start = monotonic_ms();
    if (fd < 0 || start < 0 || !SSL_set_fd(ssl, fd))
        goto done;

    do_request(ssl, fd, &address, argv[3], port, &result, start + NETWORK_TIMEOUT_MS);
    exit_code = result.status ? 0 : 1;

done:
    SSL_free(ssl);
    if (fd >= 0)
        close(fd);
    SSL_CTX_free(ctx);
    if (exit_code == 2) {
        fputs("Could not configure the HTTPS client or load the explicit CA file.\n", stderr);
    } else {
        if (result.status)
            printf("HTTP %d\n", result.status);
        else
            fprintf(stderr, "HTTPS: %s\n", result.outcome);
        if (!write_observation(&result))
            fputs("Could not write observation to fd 3.\n", stderr);
    }
    return exit_code;
}
