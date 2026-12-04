/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function (s) {
    let first = 0;
    let last = s.length - 1;

    while (first <= last) {
        if (s[first] === s[last]) {
            return first;
        }
        first++;
        last--;
    }

    return -1;
};