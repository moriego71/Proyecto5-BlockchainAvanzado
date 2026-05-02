// domain/block.js
// define la unidad mínima del sistema: un bloque con estado + comportamiento

const crypto = require('crypto');  // librería nativa de Node para SHA-256

class Block {
    constructor(index, timestamp, transactions, previousHash = '') {
        this.index = index;
        this.timestamp = timestamp;

        // CAMBIO CLAVE cambio data por transaction
        this.transactions = transactions;

        this.previousHash = previousHash;
        this.nonce = 0;

        this.hash = this.calculateHash();
    }


     calculateHash() {
        return crypto.createHash('sha256')
            .update(
                this.index +
                this.previousHash +
                this.timestamp +
                JSON.stringify(this.transactions) +
                this.nonce
            )
            .digest('hex');
    }


    async mineBlock(difficulty) {
   	 const target = Array(difficulty + 1).join("0");

   	 while (this.hash.substring(0, difficulty) !== target) {
     	   this.nonce++;
     	   this.hash = this.calculateHash();

     	   // liberar event loop cada cierta cantidad de iteraciones
     	   if (this.nonce % 10000 === 0) {
     	       await new Promise(resolve => setImmediate(resolve));
    	      }
    	   }
	}



    // **************************************************
    // VALIDACIÓN DE TRANSACCIONES DEL BLOQUE
    // **************************************************

    hasValidTransactions() {
        for (const tx of this.transactions) {
            if (!tx.isValid()) {
                return false;
            }
        }
        return true;
    }

    
    static fromJSON(data) {
        const block = new Block(
            data.index,
            data.timestamp,
            data.transactions,
            data.previousHash
        );

    block.nonce = data.nonce;
    block.hash = data.hash;

    return block;
    }
}

module.exports = Block;