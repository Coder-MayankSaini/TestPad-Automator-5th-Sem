class Solution {
    private int firstOccDesc(int[] arr, int x) {
        int lo = 0, hi = arr.length - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] == x) {
                ans = mid;
                hi = mid - 1;
            } else if (arr[mid] > x) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }

    public long firstOccurrenceSum(int[] arr, int[] queries) {
        long sum = 0;
        for (int q : queries) {
            sum += firstOccDesc(arr, q);
        }
        return sum;
    }
}
