#include <stdio.h>

#ifdef SYMBOL_ONLY
/* Deliberately shares a known name with an upstream function. */
int OQS_KEM_ml_kem_768_encaps(void)
{
    return 0;
}
#endif

#ifdef RUN_KEM
size_t fixture_roundtrip(const char *algorithm);
#endif

#ifdef TABLES_ONLY
#include "tables.h"
#endif

int main(int argc, char **argv)
{
    (void)argc;
    (void)argv;
#ifdef RUN_KEM
#ifdef NAMED_KEM
    const char *algorithm = "ML-KEM-768";
#else
    if (argc != 2)
        return 1;
    const char *algorithm = argv[1];
#endif
    size_t length = fixture_roundtrip(algorithm);
    if (!length)
        return 2;
    printf("%zu\n", length);
#elif defined(MARKER_ONLY)
    puts("ML-KEM-768");
#elif defined(SYMBOL_ONLY)
    return OQS_KEM_ml_kem_768_encaps();
#elif defined(TABLES_ONLY)
    printf("%d\n", tables[(unsigned int)argc % 256]);
#endif
    return 0;
}
