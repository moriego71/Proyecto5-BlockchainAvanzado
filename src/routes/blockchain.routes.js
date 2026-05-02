// src/routes/blockchain.routes.js

module.exports = (controller) => {

    const express = require('express');
    const router = express.Router();

    const validateMiddleware = require('../middlewares/validate.middleware');
    const safe = require('../middlewares/safe');

    console.log('CONTROLLER CHECK:', controller);

    // **************************************************
    // SCHEMAS
    // **************************************************

    const transactionSchema = (body) => {
        if (!body.fromAddress) return { error: "fromAddress is required" };
        if (!body.toAddress) return { error: "toAddress is required" };

        if (typeof body.amount !== 'number' || body.amount <= 0) {
            return { error: "amount must be > 0" };
        }

        if (!body.signature) return { error: "signature is required" };

        return { error: null };
    };

    const mineSchema = (body) => {
        if (!body.address) return { error: "miner address is required" };
        return { error: null };
    };

    // **************************************************
    // ROUTES
    // **************************************************

    router.post(
        '/transactions',
        validateMiddleware(transactionSchema),
        safe(controller.addTransaction)
    );

    router.post(
        '/mine',
        validateMiddleware(mineSchema),
        safe(controller.mine)
    );

    router.get(
        '/balance/:address',
        safe(controller.getBalance)
    );

    router.get(
        '/chain',
        safe(controller.getChain)
    );

    router.get(
        '/validate',
        safe(controller.validate)
    );

    router.get(
        '/transactions/pending',
        safe(controller.getPendingTransactions)
    );

    return router;
};