class Solution {
    public int hasCycle(int n, java.util.ArrayList<java.util.ArrayList<Integer>> adj) {
        boolean[] vis = new boolean[n];
        for (int start = 0; start < n; start++) {
            if (vis[start]) continue;
            java.util.Queue<int[]> q = new java.util.ArrayDeque<>();
            vis[start] = true;
            q.offer(new int[]{start, -1});
            while (!q.isEmpty()) {
                int[] cur = q.poll();
                int u = cur[0], parent = cur[1];
                for (int v : adj.get(u)) {
                    if (!vis[v]) {
                        vis[v] = true;
                        q.offer(new int[]{v, u});
                    } else if (v != parent) {
                        return 1;
                    }
                }
            }
        }
        return 0;
    }
}
