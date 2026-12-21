/**
 * // This is the master's API interface.
 * // You should not implement it, or speculate about its implementation
 * function Master() {
 *
 *     @param {string} word
 *     @return {integer}
 *     this.guess = function(word) {
 *         ...
 *     };
 * };
 */
/**
 * @param {string[]} words
 * @param {Master} master
 * @return {void}
 */
var findSecretWord = function (words, master) {
    function match(a, b) {
        let count = 0;
        for (let i = 0; i < 6; i++) {
            if (a[i] === b[i]) {
                count++;
            }
        }
        return count;
    }
    let candidates = words;
    while (candidates.length > 0) {
        let guess = candidates[0];
        let minMax = Infinity;
        for (let word of candidates) {
            let freq = new Array(7).fill(0);
            for (let other of candidates) {
                freq[match(word, other)]++;
            }
            let max = Math.max(...freq);
            if (max < minMax) {
                minMax = max;
                guess = word;
            }
        }
        let result = master.guess(guess);
        if (result === 6) return;
        candidates = candidates.filter(
            word => match(word, guess) === result
        );
    }
};