/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var findTargetSumWays = function (nums, target) {
    let dp = new Map();
    dp.set(0, 1);
    for (let num of nums) {
        let next = new Map();
        for (let [sum, count] of dp) {
            next.set(sum + num, (next.get(sum + num) || 0) + count);
            next.set(sum - num, (next.get(sum - num) || 0) + count);
        }
        dp = next;
    }
    return dp.get(target) || 0;
};