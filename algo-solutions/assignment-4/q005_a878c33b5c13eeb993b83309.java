class Solution {
    public java.util.ArrayList<Integer> printShortestPath(int n, java.util.ArrayList<java.util.ArrayList<Integer>> adj, int source, int destination) {
        java.util.ArrayList<Integer> path = new java.util.ArrayList<>();
        if (source < 0 || source >= n || destination < 0 || destination >= n) return path;

        boolean[] vis = new boolean[n];
        int[] parent = new int[n];
        java.util.Arrays.fill(parent, -1);

        java.util.Queue<Integer> q = new java.util.ArrayDeque<>();
        vis[source] = true;
        q.offer(source);

        while (!q.isEmpty()) {
            int u = q.poll();
            if (u == destination) break;
            for (int v : adj.get(u)) {
                if (!vis[v]) {
                    vis[v] = true;
                    parent[v] = u;
                    q.offer(v);
                }
            }
        }

        if (!vis[destination]) return path;
        for (int cur = destination; cur != -1; cur = parent[cur]) {
            path.add(cur);
        }
        java.util.Collections.reverse(path);
        return path;
    }
}
