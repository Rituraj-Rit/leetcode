/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
    let map = new Map();
    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i);
    }
    for (let [oldValue, newValue] of operations) {
        let index = map.get(oldValue);
        nums[index] = newValue;
        map.delete(oldValue);
        map.set(newValue, index);
    }
    return nums;
};