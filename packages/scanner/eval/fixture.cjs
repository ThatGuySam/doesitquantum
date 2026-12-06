const { generateKeyPairSync, encapsulate, decapsulate } = require('node:crypto');

const algorithm = process.argv[2];
if (algorithm === 'none') process.exit(0);

const { publicKey, privateKey } = generateKeyPairSync(algorithm);
if (publicKey.asymmetricKeyType !== algorithm) throw new Error('unexpected key type');
const { sharedKey, ciphertext } = encapsulate(publicKey);
const recovered = decapsulate(privateKey, ciphertext);
if (sharedKey.length !== 32 || !sharedKey.equals(recovered)) throw new Error('round trip failed');
console.log(ciphertext.length);
