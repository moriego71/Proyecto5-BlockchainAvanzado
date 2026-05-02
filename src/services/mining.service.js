//services/mining.service.js

class MiningService {
    constructor(blockchainService) {
        this.blockchainService = blockchainService;

        this.queue = [];
        this.isMining = false;
    }

    // **************************************************
    // PUBLIC API
    // **************************************************
    enqueue(minerAddress) {
        if (!minerAddress) {
            throw new Error('Miner address is required');
        }

        console.log('📥 Enqueue mining job for:', minerAddress);

        this.queue.push({
            minerAddress,
            timestamp: Date.now()
        });

        // no await → fire & controlled async
        this._processQueue();
    }

    // **************************************************
    // INTERNAL QUEUE PROCESSOR
    // **************************************************
    async _processQueue() {
        // guard clause → evita concurrencia
        if (this.isMining) return;

        this.isMining = true;

        console.log(' Mining queue started');

        while (this.queue.length > 0) {
            const job = this.queue.shift();

            try {
                console.log(' Mining started:', {
                    miner: job.minerAddress,
                    pendingJobs: this.queue.length
                });

                const start = Date.now();

                const block = await this.blockchainService.mineBlock(
                    job.minerAddress
                );

                const duration = Date.now() - start;

                console.log(' Block mined:', {
                    index: block.index,
                    txCount: block.transactions?.length || 0,
                    duration: `${duration}ms`
                });

            } catch (err) {
                console.error(' Mining error:', {
                    message: err.message,
                    miner: job.minerAddress
                });
            }
        }

        this.isMining = false;

        console.log('🧵 Mining queue idle');
    }
}

module.exports = MiningService;