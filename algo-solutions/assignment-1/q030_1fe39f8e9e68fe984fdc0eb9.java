class Solution {
    public void SegregateEvenandOddNumbers(int[] arr) {
        if (arr == null || arr.length <= 1) return;
        int l = 0, r = arr.length - 1;
        while (l < r) {
            while (l < r && (arr[l] & 1) == 0) l++;
            while (l < r && (arr[r] & 1) != 0) r--;
            if (l < r) {
                int tmp = arr[l];
                arr[l] = arr[r];
                arr[r] = tmp;
                l++;
                r--;
            }
        }
    }
}
