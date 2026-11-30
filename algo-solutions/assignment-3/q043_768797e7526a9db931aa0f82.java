class Solution {
    public int[] kSmallest(int[] arr, int k) {
        java.util.PriorityQueue<Integer> pq =
            new java.util.PriorityQueue<>(java.util.Collections.reverseOrder());
        for (int x : arr) {
            if (pq.size() < k) {
                pq.offer(x);
            } else if (x < pq.peek()) {
                pq.poll();
                pq.offer(x);
            }
        }
        int[] res = new int[k];
        for (int i = k - 1; i >= 0; i--) {
            res[i] = pq.poll();
        }
        return res;
    }
}
