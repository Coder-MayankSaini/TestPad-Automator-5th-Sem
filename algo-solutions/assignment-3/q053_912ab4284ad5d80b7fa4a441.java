class Solution {
    public ArrayList<Integer> bfsTraversal(int n, ArrayList<ArrayList<Integer>> adj, int source) {
        ArrayList<Integer> res = new ArrayList<>();
        if (n <= 0 || source < 0 || source >= n) return res;
        boolean[] visited = new boolean[n];
        java.util.Queue<Integer> q = new java.util.ArrayDeque<>();
        visited[source] = true;
        q.offer(source);
        while (!q.isEmpty()) {
            int u = q.poll();
            res.add(u);
            for (int v : adj.get(u)) {
                if (!visited[v]) {
                    visited[v] = true;
                    q.offer(v);
                }
            }
        }
        return res;
    }
}
