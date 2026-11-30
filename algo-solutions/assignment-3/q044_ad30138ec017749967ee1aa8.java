class Solution {
    public int minCost(int[] ropes) {
        if (ropes == null || ropes.length <= 1) return 0;
        java.util.PriorityQueue<Long> pq = new java.util.PriorityQueue<>();
        for (int r : ropes) {
            pq.offer((long) r);
        }
        long total = 0;
        while (pq.size() > 1) {
            long merged = pq.poll() + pq.poll();
            total += merged;
            pq.offer(merged);
        }
        return (int) total;
    }
}
