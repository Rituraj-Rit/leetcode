/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var complexNumberMultiply = function (num1, num2) {
    let [a, b] = num1.slice(0, -1).split("+").map(Number);
    let [c, d] = num2.slice(0, -1).split("+").map(Number);
    let real = a * c - b * d;
    let imaginary = a * d + b * c;
    return `${real}+${imaginary}i`;
};