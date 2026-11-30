class Solution {
    public long[] rangeSum(int[] arr, int[][] queries) {
        int n = arr.length;
        long[] pref = new long[n + 1];
        for (int i = 0; i < n; i++) {
            pref[i + 1] = pref[i] + arr[i];
        }
        long[] res = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            res[i] = pref[queries[i][1] + 1] - pref[queries[i][0]];
        }
        return res;
    }
}
