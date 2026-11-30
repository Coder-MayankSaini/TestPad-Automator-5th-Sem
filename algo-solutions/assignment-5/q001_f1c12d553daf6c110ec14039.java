class Solution {
    public int bestSplit(int[] arr) {
        long total = 0;
        for (int x : arr) total += x;
        long left = 0;
        long bestDiff = Long.MAX_VALUE;
        int bestIdx = 0;
        for (int i = 0; i < arr.length - 1; i++) {
            left += arr[i];
            long right = total - left;
            long diff = Math.abs(left - right);
            if (diff < bestDiff) {
                bestDiff = diff;
                bestIdx = i;
            }
        }
        return bestIdx;
    }
}
