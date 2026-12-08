/**
 * @param {number[]} arr
 * @return {number[]}
 */
var sortByBits = function (arr) {
    function countBits(num) {
        let count = 0;
        while (num > 0) {
            count += num % 2;
            num = Math.floor(num / 2);
        }
        return count;
    }
    return arr.sort((a, b) => {
        let countA = countBits(a);
        let countB = countBits(b);
        if (countA === countB) {
            return a - b;
        }
        return countA - countB;
    });
};