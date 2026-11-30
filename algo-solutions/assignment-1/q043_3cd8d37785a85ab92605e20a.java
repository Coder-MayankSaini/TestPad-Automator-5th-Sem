class Solution {
    public boolean isValidSudoku(int[][] grid) {
        for (int i = 0; i < 3; i++) {
            boolean[] rowSeen = new boolean[4];
            boolean[] colSeen = new boolean[4];
            for (int j = 0; j < 3; j++) {
                int rVal = grid[i][j];
                int cVal = grid[j][i];
                if (rVal < 1 || rVal > 3 || rowSeen[rVal]) return false;
                if (cVal < 1 || cVal > 3 || colSeen[cVal]) return false;
                rowSeen[rVal] = true;
                colSeen[cVal] = true;
            }
        }
        return true;
    }
}
