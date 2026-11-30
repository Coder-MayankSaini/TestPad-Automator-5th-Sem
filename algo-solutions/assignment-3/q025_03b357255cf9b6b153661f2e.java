class Solution {
    public int[] reverseKElements(int[] arr, int k) {
        if (arr == null) return new int[0];
        int left = 0;
        int right = Math.min(k, arr.length) - 1;
        while (left < right) {
            int tmp = arr[left];
            arr[left] = arr[right];
            arr[right] = tmp;
            left++;
            right--;
        }
        return arr;
    }
}
