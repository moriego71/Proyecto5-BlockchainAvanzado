// src/server.js

require('dotenv').config();

const config = require('./config');
const logger = require('./utils/logger');

const createRepository = require('./repositories');
const BlockchainService = require('./services/blockchain.service');
const MiningService = require('./services/mining.service');
const createController = require('./controllers/blockchain.controller');

const createApp = require('./app');

const start = async () => {
    try {

        // 1. Repository
        const repository = createRepository(config);
        if (repository.init) await repository.init();

        // 2. Services
        const blockchainService = new BlockchainService(repository);
        await blockchainService.init();

        const miningService = new MiningService(blockchainService);

        // 3. Controller (ACÁ VA)
        const controller = createController(blockchainService);

        // (opcional si lo usás)
        controller.setMiningService?.(miningService);

        // 4. App
        const app = createApp(controller);

        // 5. Server
        app.listen(config.port, () => {
            logger.log(`Server running on port ${config.port}`);
        });

    } catch (error) {
        logger.error('Error starting server:', error.message);
        process.exit(1);
    }
};

start();