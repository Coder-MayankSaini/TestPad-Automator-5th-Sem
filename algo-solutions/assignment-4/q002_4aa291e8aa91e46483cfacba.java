class Solution {
    private void dfs(int u, java.util.ArrayList<java.util.ArrayList<Integer>> adj, boolean[] vis, java.util.ArrayList<Integer> res) {
        vis[u] = true;
        res.add(u);
        for (int v : adj.get(u)) {
            if (!vis[v]) {
                dfs(v, adj, vis, res);
            }
        }
    }

    public java.util.ArrayList<Integer> dfsTraversal(int n, java.util.ArrayList<java.util.ArrayList<Integer>> adj, int source) {
        java.util.ArrayList<Integer> res = new java.util.ArrayList<>();
        if (source < 0 || source >= n) return res;
        boolean[] vis = new boolean[n];
        dfs(source, adj, vis, res);
        return res;
    }
}
