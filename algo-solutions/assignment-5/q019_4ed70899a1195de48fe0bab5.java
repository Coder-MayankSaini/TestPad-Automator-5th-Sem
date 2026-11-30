class Solution {
    public int[] maxGuests(int[] arrival, int[] departure) {
        Arrays.sort(arrival);
        Arrays.sort(departure);
        int i = 0, j = 0, n = arrival.length;
        int curr = 0, maxG = 0, bestTime = 0;
        while (i < n && j < n) {
            if (arrival[i] <= departure[j]) {
                curr++;
                if (curr > maxG) {
                    maxG = curr;
                    bestTime = arrival[i];
                }
                i++;
            } else {
                curr--;
                j++;
            }
        }
        return new int[]{maxG, bestTime};
    }
}
