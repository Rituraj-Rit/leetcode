/**
 * @param {string} s
 * @return {string}
 */
var decodeString = function (s) {
    let stack = [];
    let currentNum = 0;
    let currentString = "";

    for (let char of s) {
        if (!isNaN(char) && char !== " ") {
            currentNum = currentNum * 10 + Number(char);
        }
        else if (char === "[") {
            stack.push([currentString, currentNum]);
            currentString = "";
            currentNum = 0;
        }
        else if (char === "]") {
            let [prevString, num] = stack.pop();
            currentString = prevString + currentString.repeat(num);
        }
        else {
            currentString += char;
        }
    }

    return currentString;
};