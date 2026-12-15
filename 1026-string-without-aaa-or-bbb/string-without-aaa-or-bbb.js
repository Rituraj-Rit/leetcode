/**
 * @param {number} a
 * @param {number} b
 * @return {string}
 */
var strWithout3a3b = function (a, b) {
    let result = "";
    while (a > 0 || b > 0) {
        let n = result.length;
        if (n >= 2 && result[n - 1] === result[n - 2]) {
            if (result[n - 1] === "a") {
                result += "b";
                b--;
            } else {
                result += "a";
                a--;
            }
        } else {
            if (a >= b && a > 0) {
                result += "a";
                a--;
            } else if (b > 0) {
                result += "b";
                b--;
            } else {
                result += "a";
                a--;
            }
        }
    }
    return result;
};