class Solution {
    private long mergeSort(int[] arr, int[] tmp, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long inv = mergeSort(arr, tmp, lo, mid) + mergeSort(arr, tmp, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (arr[i] <= arr[j]) {
                tmp[k++] = arr[i++];
            } else {
                inv += (mid - i + 1);
                tmp[k++] = arr[j++];
            }
        }
        while (i <= mid) tmp[k++] = arr[i++];
        while (j <= hi) tmp[k++] = arr[j++];
        for (int idx = lo; idx <= hi; idx++) arr[idx] = tmp[idx];
        return inv;
    }

    public long countInversions(int[] arr) {
        int[] tmp = new int[arr.length];
        return mergeSort(arr, tmp, 0, arr.length - 1);
    }
}
