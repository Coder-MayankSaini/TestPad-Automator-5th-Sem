class Solution {
    public int shortestPath(int n, java.util.ArrayList<java.util.ArrayList<Integer>> adj, int source, int destination) {
        if (source == destination) return 0;
        int[] dist = new int[n];
        java.util.Arrays.fill(dist, -1);
        java.util.Queue<Integer> q = new java.util.ArrayDeque<>();
        dist[source] = 0;
        q.offer(source);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    if (v == destination) return dist[v];
                    q.offer(v);
                }
            }
        }
        return -1;
    }
}
