const Blockchain = require('../domain/blockchain');
const Transaction = require('../domain/transaction');
const Block = require('../domain/block');

class BlockchainService {

    constructor(repository) {
        this.repository = repository;
        this.blockchain = new Blockchain();
    }

    // **************************************************
    // INIT
    // **************************************************
    async init() {
        const saved = await this.repository.load();

        if (!saved) return;

        // 🔥 reconstruir bloques
        this.blockchain.chain = saved.chain.map(b => Block.fromJSON(b));

        // 🔥 reconstruir transacciones
        this.blockchain.pendingTransactions = (saved.pendingTransactions || []).map(tx => {
            const t = new Transaction(
                tx.fromAddress,
                tx.toAddress,
                tx.amount
            );
            t.signature = tx.signature;
            return t;
        });

        this.blockchain.difficulty = saved.difficulty;
    }

    // **************************************************
    // TRANSACTIONS
    // **************************************************
    async addTransaction(transactionData) {

        const tx = new Transaction(
            transactionData.fromAddress,
            transactionData.toAddress,
            transactionData.amount
        );

        tx.signature = transactionData.signature;

        this.blockchain.addTransaction(tx);

        await this._persist();

        return tx;
    }

    getPendingTransactions() {
        return this.blockchain.pendingTransactions;
    }

    // **************************************************
    // MINING
    // **************************************************
    async mineBlock(minerAddress) {

        const block = this.blockchain.minePendingTransactions(minerAddress);

        await this._persist();

        return block;
    }

    // **************************************************
    // CHAIN
    // **************************************************
    getChain() {
        return this.blockchain.chain;
    }

    validate() {
        return this.blockchain.isChainValid();
    }

    // **************************************************
    // BALANCE
    // **************************************************
    getBalance(address) {
        return this.blockchain.getBalanceOfAddress(address);
    }

    getPendingBalance(address) {
        return this.blockchain.getPendingBalance(address);
    }

    // **************************************************
    // PERSISTENCIA
    // **************************************************
    async _persist() {
        await this.repository.save({
            chain: this.blockchain.chain,
            difficulty: this.blockchain.difficulty,
            pendingTransactions: this.blockchain.pendingTransactions
        });
    }
}

module.exports = BlockchainService;