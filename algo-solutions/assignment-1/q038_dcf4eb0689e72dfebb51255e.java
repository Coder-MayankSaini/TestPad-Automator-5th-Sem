class Solution {
    public int coldestColumn(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int minSum = Integer.MAX_VALUE;
        int bestCol = 0;
        for (int j = 0; j < n; j++) {
            int colSum = 0;
            for (int i = 0; i < m; i++) {
                colSum += grid[i][j];
            }
            if (colSum < minSum) {
                minSum = colSum;
                bestCol = j;
            }
        }
        return bestCol;
    }
}
