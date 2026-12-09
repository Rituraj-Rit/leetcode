/**
 * @param {number} num
 * @return {number}
 */
var maximum69Number = function (num) {
    let str = String(num);
    let index = str.indexOf("6");
    if (index !== -1) {
        str = str.substring(0, index) + "9" + str.substring(index + 1);
    }
    return Number(str);
};