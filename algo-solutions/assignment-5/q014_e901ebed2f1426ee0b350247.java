class Solution {
    public long intSqrt(long n) {
        if (n <= 1) return n;
        long lo = 1, hi = Math.min(n, 1_000_000_000L), ans = 1;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (mid <= n / mid) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}
