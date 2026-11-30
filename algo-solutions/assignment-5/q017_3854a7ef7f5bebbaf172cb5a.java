class Solution {
    private void swap(int[] arr, int i, int j) {
        int tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
    }

    public int kthSmallest(int[] arr, int k) {
        Random rand = new Random(42);
        int lo = 0, hi = arr.length - 1, target = k - 1;
        while (lo <= hi) {
            int pivot = arr[lo + rand.nextInt(hi - lo + 1)];
            int lt = lo, gt = hi, i = lo;
            while (i <= gt) {
                if (arr[i] < pivot) swap(arr, lt++, i++);
                else if (arr[i] > pivot) swap(arr, i, gt--);
                else i++;
            }
            if (target < lt) hi = lt - 1;
            else if (target > gt) lo = gt + 1;
            else return pivot;
        }
        return arr[target];
    }
}
