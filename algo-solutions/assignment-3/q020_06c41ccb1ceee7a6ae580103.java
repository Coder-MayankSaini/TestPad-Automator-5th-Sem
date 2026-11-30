class Solution {
    public int moviePairExists(int[] durations, int target) {
        if (durations == null || durations.length < 2) return 0;
        java.util.HashSet<Long> seen = new java.util.HashSet<>();
        for (int d : durations) {
            long need = (long) target - (long) d;
            if (seen.contains(need)) return 1;
            seen.add((long) d);
        }
        return 0;
    }
}
