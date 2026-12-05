/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function (s) {
    let stack = [];
    for (let i = 0; i < s.length; i++) {
        let current = s[i];
        if (stack.length > 0) {
            let diff = Math.abs(current.charCodeAt(0) - stack[stack.length - 1].charCodeAt(0));

            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }
        stack.push(current);
    }
    return stack.join("");
};