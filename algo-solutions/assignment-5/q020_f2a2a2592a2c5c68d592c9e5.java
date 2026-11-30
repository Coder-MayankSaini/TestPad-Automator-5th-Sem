class Solution {
    public int maxItems(int[] prices, int budget) {
        Arrays.sort(prices);
        long cost = 0;
        int count = 0;
        for (int p : prices) {
            if (cost + p <= budget) {
                cost += p;
                count++;
            } else {
                break;
            }
        }
        return count;
    }
}
