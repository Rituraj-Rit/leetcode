/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function (s) {
    let result = "";
    for (let i = 0; i < s.length; i++) {
        if (i % 2 === 0) {
            result += s[i];
        } else {
            let shift = Number(s[i]);
            let char = String.fromCharCode(
                s.charCodeAt(i - 1) + shift
            );

            result += char;
        }
    }
    return result;
};