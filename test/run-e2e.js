// test/run.e2e.js

const EC = require('elliptic').ec;
const ec = new EC('secp256k1');

const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api/blockchain';

(async () => {
    try {
        console.log(' START E2E TEST\n');

        // **************************************************
        // 1. GENERAR WALLET A
        // **************************************************
        const keyA = ec.genKeyPair();
        const walletA = keyA.getPublic('hex');

	// **************************************************
        // 2. WALLET B
	// **************************************************
        const keyB = ec.genKeyPair();
        const walletB = keyB.getPublic('hex');

        console.log('Wallet A:', walletA);
        console.log('Wallet B:', walletB);


	// **************************************************
 	// 3. MINAR PARA OBTENER FONDOS
	// **************************************************
	console.log('\n Initial mining (reward)...');

	await axios.post(`${BASE_URL}/mine`, {
   		 address: walletA
	});

	// esperar a que termine
	await new Promise(res => setTimeout(res, 3000));

	console.log('Reward mined');


	
	

        // **************************************************
        // 4. CREAR TRANSACCIÓN
        // **************************************************
        const txData = {
            fromAddress: walletA,
            toAddress: walletB,
            amount: 50
        };

        // hash manual (igual que Transaction)
        const crypto = require('crypto');
        const hash = crypto
            .createHash('sha256')
            .update(txData.fromAddress + txData.toAddress + txData.amount)
            .digest('hex');

        const signature = keyA.sign(hash, 'base64').toDER('hex');

        console.log('\n Creating transaction...');

        await axios.post(`${BASE_URL}/transactions`, {
            ...txData,
            signature
        });

        console.log('Transaction added');

        // **************************************************
        // 5. MINAR BLOQUE CON LA TX
        // **************************************************
        console.log('\n Mining transaction...');

        await axios.post(`${BASE_URL}/mine`, {
            address: walletA
        });

        await new Promise(res => setTimeout(res, 3000));

       // **************************************************
        // 6. CONSULTAR BALANCE
        // **************************************************
        const res = await axios.get(`${BASE_URL}/balance/${walletA}`);

        console.log('\n💰 Balance Wallet A:', res.data.data.balance);

        console.log('\n🏁 TEST COMPLETED');

    } catch (err) {
        console.error('ERROR FULL:', {
    		message: err.message,
    		data: err.response?.data,
    		status: err.response?.status
});
    }
})();