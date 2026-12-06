/**
 * @param {string[]} list1
 * @param {string[]} list2
 * @return {string[]}
 */
var findRestaurant = function (list1, list2) {
    let map = new Map();
    let minSum = Infinity;
    let result = [];
    for (let i = 0; i < list1.length; i++) {
        map.set(list1[i], i);
    }
    for (let i = 0; i < list2.length; i++) {
        if (map.has(list2[i])) {
            let sum = i + map.get(list2[i]);

            if (sum < minSum) {
                minSum = sum;
                result = [list2[i]];
            } else if (sum === minSum) {
                result.push(list2[i]);
            }
        }
    }
    return result;
};