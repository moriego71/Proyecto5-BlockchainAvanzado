// blockchain.repository.memory.js

let data = null;

module.exports = {

    async save(snapshot) {
        // 🔥 guardamos copia (evita mutaciones externas)
        data = JSON.parse(JSON.stringify(snapshot));
    },

    async load() {
        if (!data) return null;

        // 🔥 devolvemos copia
        return JSON.parse(JSON.stringify(data));
    }
};