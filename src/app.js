

// src/app.js

const express = require('express');
const errorMiddleware = require('./middlewares/error.middleware');

module.exports = (controller) => {

    const app = express(); // ✅ BIEN

    app.use(express.json());

    const blockchainRoutes = require('./routes/blockchain.routes')(controller);

    app.use('/api/blockchain', blockchainRoutes);

    app.get('/', (req, res) => {
        res.send('API running');
    });

    app.use(errorMiddleware);

    return app;
};