class Solution {
    private int find(int[] parent, int x) {
        if (parent[x] == x) return x;
        return parent[x] = find(parent, parent[x]);
    }

    public long maxProfit(int[] deadline, int[] profit, int[] holidays) {
        int n = deadline.length;
        int maxD = 0;
        for (int d : deadline) if (d > maxD) maxD = d;

        int[] parent = new int[maxD + 1];
        for (int i = 0; i <= maxD; i++) parent[i] = i;

        for (int h : holidays) {
            if (h >= 1 && h <= maxD) {
                parent[h] = find(parent, h - 1);
            }
        }

        Integer[] idx = new Integer[n];
        for (int i = 0; i < n; i++) idx[i] = i;
        Arrays.sort(idx, (a, b) -> Integer.compare(profit[b], profit[a]));

        long total = 0;
        for (int i : idx) {
            int d = Math.min(deadline[i], maxD);
            int slot = find(parent, d);
            if (slot > 0) {
                total += profit[i];
                parent[slot] = find(parent, slot - 1);
            }
        }
        return total;
    }
}
