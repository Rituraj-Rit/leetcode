/**
 * @param {number[]} widths
 * @param {string} s
 * @return {number[]}
 */
var numberOfLines = function (widths, s) {
    let lines = 1;
    let currentWidth = 0;
    for (let i = 0; i < s.length; i++) {
        let width = widths[s.charCodeAt(i) - 97];

        if (currentWidth + width > 100) {
            lines++;
            currentWidth = width;
        } else {
            currentWidth += width;
        }
    }
    return [lines, currentWidth];
};