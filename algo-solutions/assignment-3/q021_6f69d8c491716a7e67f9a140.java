class Solution {
    public int budgetPairExists(int[] expenses, int budget) {
        if (expenses == null || expenses.length < 2) return 0;
        java.util.HashSet<Long> seen = new java.util.HashSet<>();
        for (int e : expenses) {
            long need = (long) budget - (long) e;
            if (seen.contains(need)) return 1;
            seen.add((long) e);
        }
        return 0;
    }
}
