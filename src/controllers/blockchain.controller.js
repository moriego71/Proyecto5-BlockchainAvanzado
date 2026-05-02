// controllers/blockchain.controller.js

module.exports = (service) => {

    const response = require('../utils/response');
    const catchAsync = require('../utils/catchAsync');

    const addTransaction = catchAsync(async (req, res) => {
        const tx = await service.addTransaction(req.body);
        response.success(res, tx, 201);
    });

    const mine = catchAsync(async (req, res) => {
        const { address } = req.body;

        const block = await service.mineBlock(address);

        response.success(res, {
            message: 'Block mined successfully',
            block
        });
    });

    const getBalance = (req, res) => {
        const balance = service.getBalance(req.params.address);
        response.success(res, { balance });
    };

    const getChain = (req, res) => {
        response.success(res, service.getChain());
    };

    const validate = (req, res) => {
        response.success(res, {
            valid: service.validate()
        });
    };

    const getPendingTransactions = (req, res) => {
        response.success(res, service.getPendingTransactions());
    };

///////
console.log('BLOCKCHAIN INSTANCE:', service.blockchain);
console.log('HAS METHOD:', typeof service.blockchain.getBalanceOfAddress);
///////

    return {
        addTransaction,
        mine,
        getBalance,
        getChain,
        validate,
        getPendingTransactions
    };
};