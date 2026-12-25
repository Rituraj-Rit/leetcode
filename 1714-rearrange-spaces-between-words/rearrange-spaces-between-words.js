/**
 * @param {string} text
 * @return {string}
 */
var reorderSpaces = function (text) {
    let spaces = 0;
    for (let ch of text) {
        if (ch === " ") spaces++;
    }
    let words = text.trim().split(/\s+/);
    if (words.length === 1) {
        return words[0] + " ".repeat(spaces);
    }
    let gap = Math.floor(spaces / (words.length - 1));
    let extra = spaces % (words.length - 1);
    return words.join(" ".repeat(gap)) + " ".repeat(extra);
};