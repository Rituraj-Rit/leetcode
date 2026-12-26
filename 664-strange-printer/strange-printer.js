/**
 * @param {string} s
 * @return {number}
 */
var strangePrinter = function (s) {
    let str = "";
    for (let ch of s) {
        if (str[str.length - 1] !== ch) {
            str += ch;
        }
    }
    let n = str.length;
    let dp = Array.from({ length: n }, () =>
        Array(n).fill(0)
    );
    for (let i = n - 1; i >= 0; i--) {
        dp[i][i] = 1;
        for (let j = i + 1; j < n; j++) {
            dp[i][j] = dp[i + 1][j] + 1;

            for (let k = i + 1; k <= j; k++) {
                if (str[i] === str[k]) {
                    let middle = k === i + 1 ? 0 : dp[i + 1][k - 1];

                    dp[i][j] = Math.min(
                        dp[i][j],
                        middle + dp[k][j]
                    );
                }
            }
        }
    }
    return dp[0][n - 1];
};