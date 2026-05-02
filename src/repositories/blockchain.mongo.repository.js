// blockchain.mongo.repository.js


const { MongoClient } = require('mongodb');
const BlockchainRepository = require('./blockchain.repository');

const COLLECTION = 'chain';

class MongoBlockchainRepository extends BlockchainRepository {

    constructor(uri) {
        super();
        this.client = new MongoClient(uri);
        this.db = null;
        this.collection = null;
    }

    // contrato obligatorio
    async init() {
        try {
            await this.client.connect();

            // 🔥 IMPORTANTE: usar DB explícita
            this.db = this.client.db('blockchain_db');

            this.collection = this.db.collection(COLLECTION);

        } catch (error) {
            console.error('Mongo init error:', error.message);
            throw error;
        }
    }

    // **************************************************
    // CAMBIO: ahora recibe snapshot (data)
    // **************************************************
    async save(data) {
        try {
            // VALIDACIÓN MÍNIMA
            if (!data.chain || !Array.isArray(data.chain)) {
                throw new Error("Invalid chain");
            }

            if (typeof data.difficulty !== 'number') {
                throw new Error("Invalid difficulty");
            }

            // backward compatible
            const pendingTransactions =
                data.pendingTransactions ||
                data.pendingData ||
                [];

            await this.collection.replaceOne(
                { _id: 'blockchain' },
                {
                    _id: 'blockchain',
                    chain: data.chain,
                    difficulty: data.difficulty,
                    pendingTransactions // 🔥 NUEVO
                },
                { upsert: true }
            );

        } catch (error) {
            console.error("Mongo save error:", error.message);
            throw error;
        }
    }

    async load() {
        try {
            const data = await this.collection.findOne({ _id: 'blockchain' });

            if (!data) return null;

            return {
                chain: data.chain,
                difficulty: data.difficulty,

                // 🔥 backward compatible
                pendingTransactions:
                    data.pendingTransactions ||
                    data.pendingData ||
                    []
            };

        } catch (error) {
            console.error("Mongo load error:", error.message);
            return null;
        }
    }
}

module.exports = MongoBlockchainRepository;
