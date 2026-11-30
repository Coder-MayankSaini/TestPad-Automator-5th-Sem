class Solution {
    public int[] heapSort(int[] arr) {
        if (arr == null || arr.length <= 1) return arr;
        int n = arr.length;
        for (int i = n / 2 - 1; i >= 0; i--) {
            siftDown(arr, n, i);
        }
        for (int end = n - 1; end > 0; end--) {
            int tmp = arr[0];
            arr[0] = arr[end];
            arr[end] = tmp;
            siftDown(arr, end, 0);
        }
        return arr;
    }

    private void siftDown(int[] arr, int n, int idx) {
        while (true) {
            int left = 2 * idx + 1;
            int right = 2 * idx + 2;
            int largest = idx;
            if (left < n && arr[left] > arr[largest]) {
                largest = left;
            }
            if (right < n && arr[right] > arr[largest]) {
                largest = right;
            }
            if (largest != idx) {
                int tmp = arr[idx];
                arr[idx] = arr[largest];
                arr[largest] = tmp;
                idx = largest;
            } else {
                break;
            }
        }
    }
}
