/**
 * @param {number} n
 * @return {number}
 */
var countLargestGroup = function (n) {
    let freq = {};
    let maxSize = 0;
    let count = 0;
    for (let i = 1; i <= n; i++) {
        let num = i;
        let sum = 0;
        while (num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }
        freq[sum] = (freq[sum] || 0) + 1;
        maxSize = Math.max(maxSize, freq[sum]);
    }
    for (let key in freq) {
        if (freq[key] === maxSize) {
            count++;
        }
    }
    return count;
};