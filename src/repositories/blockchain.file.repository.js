// blockchain.file.repository.js

const fs = require('fs');
const path = require('path');
const BlockchainRepository = require('./blockchain.repository');

const FILE_PATH = path.join(__dirname, '../../data/blockchain.json');

class FileBlockchainRepository extends BlockchainRepository {

    // **************************************************
    // CAMBIO: ahora recibe un "snapshot" del estado
    // no una instancia de Blockchain
    // **************************************************

    save(data) {
        try {
            const dir = path.dirname(FILE_PATH);

            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            if (!data.chain || !Array.isArray(data.chain)) {
                throw new Error("Invalid blockchain structure");
            }

            if (typeof data.difficulty !== 'number') {
                throw new Error("Invalid difficulty value");
            }

            if (!data.pendingTransactions) {
                data.pendingTransactions = [];
            }

            fs.writeFileSync(
                FILE_PATH,
                JSON.stringify(data, null, 2)
            );

        } catch (error) {
            console.error("Error saving blockchain:", error.message);
            throw error;
        }
    }

    load() {
        try {
            if (!fs.existsSync(FILE_PATH)) {
                return null;
            }

            const data = fs.readFileSync(FILE_PATH, 'utf-8');

            if (!data || data.trim() === '') {
                return null;
            }

            const parsed = JSON.parse(data);

            if (!parsed.pendingTransactions) {
                parsed.pendingTransactions = [];
            }

            return parsed;

        } catch (error) {
            console.error("Error loading blockchain:", error.message);
            return null;
        }
    }
}

module.exports = FileBlockchainRepository;