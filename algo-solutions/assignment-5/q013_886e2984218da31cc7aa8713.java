class Solution {
    public double maxValue(int[] values, int[] weights, int W) {
        int n = values.length;
        Integer[] idx = new Integer[n];
        for (int i = 0; i < n; i++) idx[i] = i;
        Arrays.sort(idx, (a, b) -> Long.compare((long) values[b] * weights[a], (long) values[a] * weights[b]));

        double total = 0.0;
        int rem = W;
        for (int i : idx) {
            if (rem == 0) break;
            if (weights[i] <= rem) {
                total += values[i];
                rem -= weights[i];
            } else {
                total += (double) values[i] * rem / weights[i];
                rem = 0;
            }
        }
        return total;
    }
}
