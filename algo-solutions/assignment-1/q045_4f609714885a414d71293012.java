class Solution {
    public int antiDiagonalSum(int[][] mat) {
        int n = mat.length;
        int sum = 0;
        for (int i = 0; i < n; i++) {
            sum += mat[i][n - 1 - i];
        }
        return sum;
    }
}
