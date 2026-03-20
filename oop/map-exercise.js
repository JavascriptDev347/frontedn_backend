// ============================================
// MAP — AMALIY ISHLATISH
// ============================================

// 1. So'zlar chastotasini hisoblash
function wordFrequency(text) {
    const freq = new Map();
    const words = text.toLowerCase().split(/\s+/);

    for (const word of words) {
        freq.set(word, (freq.get(word) || 0) + 1);
    }

    return freq;
}

const freq = wordFrequency("men men sen sen u men");
console.log(freq.get("men")); // 3
console.log(freq.get("sen")); // 2

// 2. Cache (Memoization)
function memoize(fn) {
    const cache = new Map();

    return function (...args) {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            console.log("Cache'dan olindi");
            return cache.get(key);
        }

        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}

const slowSquare = (n) => {
    // Sekin hisoblash simulatsiyasi
    return n * n;
};

const fastSquare = memoize(slowSquare);
fastSquare(5);  // Hisoblandi
fastSquare(5);  // Cache'dan olindi
fastSquare(10); // Hisoblandi