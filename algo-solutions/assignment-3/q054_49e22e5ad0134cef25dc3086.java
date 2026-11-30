class Solution {
    public ArrayList<ArrayList<Integer>> buildAdjacencyList(int n, int[][] edges) {
        ArrayList<ArrayList<Integer>> adj = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            adj.add(new ArrayList<>());
        }
        if (edges != null) {
            for (int[] e : edges) {
                int u = e[0];
                int v = e[1];
                adj.get(u).add(v);
                adj.get(v).add(u);
            }
        }
        for (int i = 0; i < n; i++) {
            java.util.Collections.sort(adj.get(i));
        }
        return adj;
    }
}
