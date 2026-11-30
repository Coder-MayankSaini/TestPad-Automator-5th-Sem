class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        java.util.Map<Integer, Integer> freq = new java.util.HashMap<>();
        for (int x : nums) {
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }
        java.util.PriorityQueue<java.util.Map.Entry<Integer, Integer>> pq =
            new java.util.PriorityQueue<>((a, b) -> {
                int cmp = Integer.compare(a.getValue(), b.getValue());
                return cmp != 0 ? cmp : Integer.compare(b.getKey(), a.getKey());
            });
        for (java.util.Map.Entry<Integer, Integer> e : freq.entrySet()) {
            pq.offer(e);
            if (pq.size() > k) {
                pq.poll();
            }
        }
        int[] res = new int[k];
        for (int i = k - 1; i >= 0; i--) {
            res[i] = pq.poll().getKey();
        }
        return res;
    }
}
