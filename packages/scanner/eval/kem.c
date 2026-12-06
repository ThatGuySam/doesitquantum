#include <openssl/crypto.h>
#include <openssl/evp.h>

/* Only used by the project-owned fixtures. Returns the ciphertext length
 * after verifying that both sides obtained the same nonempty shared secret. */
size_t fixture_roundtrip(const char *algorithm)
{
    EVP_PKEY *key = EVP_PKEY_Q_keygen(NULL, NULL, algorithm);
    EVP_PKEY_CTX *send = NULL, *receive = NULL;
    unsigned char ciphertext[2048], shared[128], recovered[128];
    size_t ciphertext_len = sizeof(ciphertext);
    size_t shared_len = sizeof(shared), recovered_len = sizeof(recovered);
    size_t result = 0;

    if (key == NULL)
        goto done;
    send = EVP_PKEY_CTX_new_from_pkey(NULL, key, NULL);
    receive = EVP_PKEY_CTX_new_from_pkey(NULL, key, NULL);
    if (send == NULL || receive == NULL ||
        EVP_PKEY_encapsulate_init(send, NULL) != 1 ||
        EVP_PKEY_encapsulate(send, ciphertext, &ciphertext_len, shared, &shared_len) != 1 ||
        EVP_PKEY_decapsulate_init(receive, NULL) != 1 ||
        EVP_PKEY_decapsulate(receive, recovered, &recovered_len, ciphertext, ciphertext_len) != 1 ||
        shared_len != 32 || recovered_len != shared_len ||
        CRYPTO_memcmp(shared, recovered, shared_len) != 0)
        goto done;
    result = ciphertext_len;

done:
    OPENSSL_cleanse(shared, sizeof(shared));
    OPENSSL_cleanse(recovered, sizeof(recovered));
    EVP_PKEY_CTX_free(receive);
    EVP_PKEY_CTX_free(send);
    EVP_PKEY_free(key);
    return result;
}
