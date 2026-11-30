class Solution {
    public int[] sortThree(int[] arr) {
        int lo = 0, mid = 0, hi = arr.length - 1;
        while (mid <= hi) {
            if (arr[mid] == 0) {
                int tmp = arr[lo];
                arr[lo] = arr[mid];
                arr[mid] = tmp;
                lo++;
                mid++;
            } else if (arr[mid] == 1) {
                mid++;
            } else {
                int tmp = arr[mid];
                arr[mid] = arr[hi];
                arr[hi] = tmp;
                hi--;
            }
        }
        return arr;
    }
}
