class Solution {
    public int[][] buildAdjacencyMatrix(int n, int[][] edges) {
        int[][] mat = new int[n][n];
        for (int[] e : edges) {
            int u = e[0], v = e[1];
            mat[u][v] = 1;
            mat[v][u] = 1;
        }
        return mat;
    }
}
