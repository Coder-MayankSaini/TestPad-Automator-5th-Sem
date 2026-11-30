class Solution {
    public int[] buildSetList(int[] arr) {
        if (arr == null || arr.length == 0) return new int[0];
        int[] sorted = java.util.Arrays.copyOf(arr, arr.length);
        java.util.Arrays.sort(sorted);
        int unique = 1;
        for (int i = 1; i < sorted.length; i++) {
            if (sorted[i] != sorted[i - 1]) unique++;
        }
        int[] res = new int[unique];
        int idx = 0;
        for (int i = sorted.length - 1; i >= 0; i--) {
            if (i == sorted.length - 1 || sorted[i] != sorted[i + 1]) {
                res[idx++] = sorted[i];
            }
        }
        return res;
    }
}
