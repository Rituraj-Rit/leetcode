/**
 * @param {number} n
 * @return {number}
 */
var primePalindrome = function (n) {
    if (n <= 2) return 2;
    if (n <= 3) return 3;
    if (n <= 5) return 5;
    if (n <= 7) return 7;
    if (n <= 11) return 11;
    for (let i = 1; i < 100000; i++) {
        let s = String(i);
        let palindrome = Number(s + s.split("").reverse().join("").slice(1));

        if (palindrome >= n && isPrime(palindrome)) {
            return palindrome;
        }
    }
};

function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) return false;
    }
    return true;
};