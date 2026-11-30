class Solution {
    public int cargoPairExists(int[] weights, int target) {
        if (weights == null || weights.length < 2) return 0;
        java.util.HashSet<Long> seen = new java.util.HashSet<>();
        for (int w : weights) {
            long need = (long) target - (long) w;
            if (seen.contains(need)) return 1;
            seen.add((long) w);
        }
        return 0;
    }
}
