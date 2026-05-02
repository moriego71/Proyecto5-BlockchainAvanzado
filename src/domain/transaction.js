// domain/transaction.js

const crypto = require('crypto');

// NUEVO
const EC = require('elliptic').ec;
const ec = new EC('secp256k1');

class Transaction {

    constructor(fromAddress, toAddress, amount) {
        this.fromAddress = fromAddress;
        this.toAddress = toAddress;
        this.amount = amount;

        this.signature = null;
    }

    // **************************************************
    // HASH DE LA TRANSACCIÓN
    // **************************************************
    calculateHash() {
        return crypto
            .createHash('sha256')
            .update(
                this.fromAddress +
                this.toAddress +
                this.amount
            )
            .digest('hex');
    }

    // **************************************************
    // FIRMA DE TRANSACCIÓN
    // **************************************************
    signTransaction(signingKey) {

        // 🔥 VALIDACIÓN CLAVE (MUY IMPORTANTE)
        if (signingKey.getPublic('hex') !== this.fromAddress) {
            throw new Error('Cannot sign transactions for other wallets');
        }

        const hashTx = this.calculateHash();

        const sig = signingKey.sign(hashTx, 'base64');

        this.signature = sig.toDER('hex');
    }

    // **************************************************
    // VALIDACIÓN REAL
    // **************************************************
    isValid() {

        // mining reward
        if (this.fromAddress === null) return true;

        if (!this.signature || this.signature.length === 0) {
            return false;
        }

        try {
            const publicKey = ec.keyFromPublic(this.fromAddress, 'hex');

            return publicKey.verify(
                this.calculateHash(),
                this.signature
            );

        } catch (err) {
            return false;
        }
    }
}

module.exports = Transaction;