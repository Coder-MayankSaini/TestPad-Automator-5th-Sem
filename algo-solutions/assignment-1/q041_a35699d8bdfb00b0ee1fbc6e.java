class Solution {
    public int getMaxGoldRow(int[][] grid) {
        int maxSum = Integer.MIN_VALUE;
        int bestRow = 0;
        for (int i = 0; i < grid.length; i++) {
            int sum = 0;
            for (int j = 0; j < grid[i].length; j++) {
                sum += grid[i][j];
            }
            if (sum > maxSum) {
                maxSum = sum;
                bestRow = i;
            }
        }
        return bestRow;
    }
}
