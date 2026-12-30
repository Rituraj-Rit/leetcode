/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
    let map = new Map();
    for (let str of arr) {
        map.set(str, (map.get(str) || 0) + 1);
    }
    for (let str of arr) {
        if (map.get(str) === 1) {
            k--;

            if (k === 0) {
                return str;
            }
        }
    }
    return "";
};