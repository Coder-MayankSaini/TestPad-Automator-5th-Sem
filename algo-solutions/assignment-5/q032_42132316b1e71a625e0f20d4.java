class Solution {
    public long[] applyUpdates(int n, int[][] ops) {
        long[] diff = new long[n + 1];
        for (int[] op : ops) {
            diff[op[0]] += op[2];
            if (op[1] + 1 < n) {
                diff[op[1] + 1] -= op[2];
            }
        }
        long[] res = new long[n];
        long cur = 0;
        for (int i = 0; i < n; i++) {
            cur += diff[i];
            res[i] = cur;
        }
        return res;
    }
}
