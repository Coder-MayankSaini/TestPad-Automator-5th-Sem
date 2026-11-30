class Solution {
    public int[][] countNeighbors(int[][] matrix) {
        int m = matrix.length, n = matrix[0].length;
        int[][] res = new int[m][n];
        int[] dr = {-1, 1, 0, 0};
        int[] dc = {0, 0, -1, 1};
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                int count = 0;
                for (int d = 0; d < 4; d++) {
                    int nr = i + dr[d], nc = j + dc[d];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && matrix[nr][nc] == 1) {
                        count++;
                    }
                }
                res[i][j] = count;
            }
        }
        return res;
    }
}
