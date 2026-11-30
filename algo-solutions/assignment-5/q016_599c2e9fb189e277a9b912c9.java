class Solution {
    private int find(int[] parent, int x) {
        if (parent[x] == x) return x;
        return parent[x] = find(parent, parent[x]);
    }

    public int[] selectJobs(int[] deadline, int[] profit) {
        int n = deadline.length;
        int maxD = 0;
        for (int d : deadline) if (d > maxD) maxD = d;

        int[] parent = new int[maxD + 1];
        for (int i = 0; i <= maxD; i++) parent[i] = i;

        Integer[] idx = new Integer[n];
        for (int i = 0; i < n; i++) idx[i] = i;
        Arrays.sort(idx, (a, b) -> {
            if (profit[b] != profit[a]) return Integer.compare(profit[b], profit[a]);
            return Integer.compare(a, b);
        });

        int[] slotJob = new int[maxD + 1];
        int count = 0;
        for (int i : idx) {
            int d = Math.min(deadline[i], maxD);
            int slot = find(parent, d);
            if (slot > 0) {
                slotJob[slot] = i + 1;
                count++;
                parent[slot] = find(parent, slot - 1);
            }
        }

        int[] res = new int[count];
        int k = 0;
        for (int d = 1; d <= maxD; d++) {
            if (slotJob[d] != 0) res[k++] = slotJob[d];
        }
        return res;
    }
}
