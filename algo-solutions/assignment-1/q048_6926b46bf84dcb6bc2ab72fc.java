class Solution {

    private static int dfs(int[][] grid, int r, int c, int remaining) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] == -1) {
            return 0;
        }
        if (grid[r][c] == 2) {
            return remaining == 0 ? 1 : 0;
        }
        int saved = grid[r][c];
        grid[r][c] = -1;
        int paths = dfs(grid, r + 1, c, remaining - 1)
                  + dfs(grid, r - 1, c, remaining - 1)
                  + dfs(grid, r, c + 1, remaining - 1)
                  + dfs(grid, r, c - 1, remaining - 1);
        grid[r][c] = saved;
        return paths;
    }

    public static int uniquePathsIII(int[][] grid) {
        int startR = 0, startC = 0, remaining = 0;
        for (int i = 0; i < grid.length; i++) {
            for (int j = 0; j < grid[0].length; j++) {
                if (grid[i][j] == 0) {
                    remaining++;
                } else if (grid[i][j] == 1) {
                    startR = i;
                    startC = j;
                    remaining++;
                }
            }
        }
        return dfs(grid, startR, startC, remaining);
    }

}
