class Solution {
    public int[] extractLuckyCells(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[] rowMax = new int[m];
        int[] colMin = new int[n];
        for (int i = 0; i < m; i++) rowMax[i] = Integer.MIN_VALUE;
        for (int j = 0; j < n; j++) colMin[j] = Integer.MAX_VALUE;

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] > rowMax[i]) rowMax[i] = grid[i][j];
                if (grid[i][j] < colMin[j]) colMin[j] = grid[i][j];
            }
        }

        java.util.List<Integer> res = new java.util.ArrayList<>();
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == rowMax[i] && grid[i][j] == colMin[j]) {
                    res.add(grid[i][j]);
                }
            }
        }
        int[] ans = new int[res.size()];
        for (int i = 0; i < res.size(); i++) ans[i] = res.get(i);
        return ans;
    }
}
