module.exports = (fn) => (req, res, next) => {
    try {
        const result = fn(req, res, next);

        // si es Promise
        if (result && typeof result.then === 'function') {
            return result.catch(next);
        }

        return result;

    } catch (err) {
        next(err);
    }
};