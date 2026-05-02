// test/wallet.js

const EC = require('elliptic').ec;
const ec = new EC('secp256k1');

const key = ec.genKeyPair();

console.log('PUBLIC:', key.getPublic('hex'));
console.log('PRIVATE:', key.getPrivate('hex'));