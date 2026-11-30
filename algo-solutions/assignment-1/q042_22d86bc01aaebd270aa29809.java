class Solution {
    public void cleanDebrisRows(int[][] grid) {
        for (int i = 0; i < grid.length; i++) {
            boolean allOnes = true;
            for (int j = 0; j < grid[i].length; j++) {
                if (grid[i][j] != 1) {
                    allOnes = false;
                    break;
                }
            }
            if (allOnes) {
                for (int j = 0; j < grid[i].length; j++) {
                    grid[i][j] = 0;
                }
            }
        }
    }
}
