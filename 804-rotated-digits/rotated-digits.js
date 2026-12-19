/**
 * @param {number} n
 * @return {number}
 */
var rotatedDigits = function (n) {
    let count = 0;
    for (let i = 1; i <= n; i++) {
        let num = i;
        let good = false;
        let valid = true;
        while (num > 0) {
            let digit = num % 10;
            if (digit === 3 || digit === 4 || digit === 7) {
                valid = false;
                break;
            }
            if (digit === 2 || digit === 5 ||
                digit === 6 || digit === 9) {
                good = true;
            }
            num = Math.floor(num / 10);
        }
        if (valid && good) {
            count++;
        }
    }
    return count;
};