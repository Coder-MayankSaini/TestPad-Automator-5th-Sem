class Solution {
    private int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int tmp = arr[i];
                arr[i] = arr[j];
                arr[j] = tmp;
            }
        }
        int tmp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = tmp;
        return i + 1;
    }

    private void quickSort(int[] arr, int low, int high, List<Integer> trace) {
        if (low < high) {
            int p = partition(arr, low, high);
            trace.add(p);
            quickSort(arr, low, p - 1, trace);
            quickSort(arr, p + 1, high, trace);
        }
    }

    public int[] quickSortTrace(int[] arr) {
        List<Integer> trace = new ArrayList<>();
        quickSort(arr, 0, arr.length - 1, trace);
        int[] res = new int[trace.size()];
        for (int i = 0; i < trace.size(); i++) res[i] = trace.get(i);
        return res;
    }
}
