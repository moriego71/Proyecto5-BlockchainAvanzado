test/transaction.test.js

const EC = require('elliptic').ec;
const ec = new EC('secp256k1');

const Transaction = require('../src/domain/transaction');

// crear wallet
const key = ec.genKeyPair();
const publicKey = key.getPublic('hex');

// crear transacción
const tx = new Transaction(publicKey, 'address_B', 100);

// antes de firmar
console.log('Valid (before):', tx.isValid());

// firmar
tx.signTransaction(key);

// después de firmar
console.log('Valid (after):', tx.isValid());