class Solution {
    public long countSubarrays(int[] arr, int k) {
        Map<Long, Long> freq = new HashMap<>();
        freq.put(0L, 1L);
        long sum = 0;
        long ans = 0;
        for (int x : arr) {
            sum += x;
            ans += freq.getOrDefault(sum - k, 0L);
            freq.put(sum, freq.getOrDefault(sum, 0L) + 1L);
        }
        return ans;
    }
}
