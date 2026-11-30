class Solution {
    public int[] reverseQueue(int[] arr) {
        if (arr == null || arr.length == 0) return new int[0];
        int n = arr.length;
        int[] res = new int[n];
        for (int i = 0; i < n; i++) {
            res[i] = arr[n - 1 - i];
        }
        return res;
    }
}
