// domain/blockchain.js
// Mantiene una cadena de bloques válida e inmutable

// domain/blockchain.js
// Mantiene una cadena de bloques válida e inmutable

const Block = require('./block');
const Transaction = require('./transaction'); // NUEVO

class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 2;

        this.pendingTransactions = [];
        this.miningReward = 100;
    }

    createGenesisBlock() {
        // FIX: ahora usa array de transacciones
        return new Block(0, Date.now(), [], "0");
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

/////////////
    getBalanceOfAddress(address) {
    let balance = 0;

    for (const block of this.chain) {
        for (const tx of block.transactions) {

            if (tx.fromAddress === address) {
                balance -= tx.amount;
            }

            if (tx.toAddress === address) {
                balance += tx.amount;
            }
        }
    }

    return balance;
}
/////////
    // **************************************************
    // TRANSACCIONES
    // **************************************************
    addTransaction(transaction) {
        if (!transaction.fromAddress || !transaction.toAddress) {
            throw new Error('Transaction must include from and to address');
        }

        if (!transaction.isValid()) {
            throw new Error('Invalid transaction');
        }

        this.pendingTransactions.push(transaction);
    }

    // **************************************************
    // MINADO REAL (CORE DEL SISTEMA)
    // **************************************************
    minePendingTransactions(miningRewardAddress) {

        // reward
        const rewardTx = new Transaction(
            null,
            miningRewardAddress,
            this.miningReward
        );

        this.pendingTransactions.push(rewardTx);

        const block = new Block(
            this.chain.length,
            Date.now(),
            this.pendingTransactions,
            this.getLatestBlock().hash
        );

        block.mineBlock(this.difficulty);

        this.chain.push(block);

        // reset pool
        this.pendingTransactions = [];

        return block;
    }

    // **************************************************
    // DEPRECATED (mantener solo si querés compatibilidad)
    // **************************************************
    async addBlock(data) {
        const newBlock = new Block(
            this.chain.length,
            Date.now(),
            [data], // lo envolvemos como transacción simple
            this.getLatestBlock().hash
        );

        newBlock.mineBlock(this.difficulty);

        this.chain.push(newBlock);

        return newBlock;
    }

    // **************************************************
    // VALIDACIÓN COMPLETA
    // **************************************************
    isChainValid() {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            // validar transacciones
            if (!currentBlock.hasValidTransactions()) {
                return false;
            }

            // validar hash
            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }

            // validar enlace
            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }

        return true;
    }
}

module.exports = Blockchain;