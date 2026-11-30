class Solution {
    public int minEvenDays(int[] sales, int[][] queries) {
        int n = sales.length;
        int[] pref = new int[n + 1];
        for (int i = 0; i < n; i++) {
            pref[i + 1] = pref[i] + ((sales[i] % 2 == 0) ? 1 : 0);
        }
        int minCount = Integer.MAX_VALUE;
        for (int[] q : queries) {
            int cnt = pref[q[1] + 1] - pref[q[0]];
            if (cnt < minCount) minCount = cnt;
        }
        return minCount;
    }
}
