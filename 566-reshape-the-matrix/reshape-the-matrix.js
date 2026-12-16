/**
 * @param {number[][]} mat
 * @param {number} r
 * @param {number} c
 * @return {number[][]}
 */
var matrixReshape = function (mat, r, c) {
    let m = mat.length;
    let n = mat[0].length;
    if (m * n !== r * c) {
        return mat;
    }
    let result = Array.from({ length: r }, () => Array(c).fill(0));
    for (let i = 0; i < m * n; i++) {
        let row = Math.floor(i / c);
        let col = i % c;
        result[row][col] = mat[Math.floor(i / n)][i % n];
    }
    return result;
};