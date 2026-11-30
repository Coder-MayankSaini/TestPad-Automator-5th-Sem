class Solution {
    public long minMaxLateness(int[] time, int[] deadline) {
        int n = time.length;
        Integer[] idx = new Integer[n];
        for (int i = 0; i < n; i++) idx[i] = i;
        Arrays.sort(idx, (a, b) -> Integer.compare(deadline[a], deadline[b]));

        long f = 0;
        long maxLate = 0;
        for (int i : idx) {
            f += time[i];
            long late = f - deadline[i];
            if (late > maxLate) maxLate = late;
        }
        return maxLate;
    }
}
