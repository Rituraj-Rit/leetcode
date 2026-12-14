/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function (s1, s2) {
    if (s1.length > s2.length) return false;
    let count1 = Array(26).fill(0);
    let count2 = Array(26).fill(0);
    for (let i = 0; i < s1.length; i++) {
        count1[s1.charCodeAt(i) - 97]++;
        count2[s2.charCodeAt(i) - 97]++;
    }
    for (let i = s1.length; i < s2.length; i++) {
        if (count1.every((val, index) => val === count2[index])) {
            return true;
        }
        count2[s2.charCodeAt(i) - 97]++;
        count2[s2.charCodeAt(i - s1.length) - 97]--;
    }
    return count1.every((val, index) => val === count2[index]);
};