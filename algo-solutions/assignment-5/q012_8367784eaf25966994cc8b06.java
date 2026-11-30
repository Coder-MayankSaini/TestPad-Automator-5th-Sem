class Solution {
    public int[][] floorCeil(int[] arr, int[] queries) {
        int n = arr.length;
        int[][] res = new int[queries.length][2];
        for (int i = 0; i < queries.length; i++) {
            int x = queries[i];
            int fl = -1, lo = 0, hi = n - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (arr[mid] <= x) {
                    fl = arr[mid];
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            int ce = -1;
            lo = 0;
            hi = n - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (arr[mid] >= x) {
                    ce = arr[mid];
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            res[i][0] = fl;
            res[i][1] = ce;
        }
        return res;
    }
}
