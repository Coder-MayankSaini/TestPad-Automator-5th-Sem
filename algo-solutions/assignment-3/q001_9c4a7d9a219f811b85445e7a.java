class Solution {
    public int[] sortStack(int[] arr) {
        if (arr == null || arr.length == 0) return new int[0];
        int[] res = java.util.Arrays.copyOf(arr, arr.length);
        java.util.Arrays.sort(res);
        return res;
    }
}
