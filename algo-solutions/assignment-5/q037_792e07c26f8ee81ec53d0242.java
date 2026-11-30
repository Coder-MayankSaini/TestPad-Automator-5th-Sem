class Solution {
    private void mergeSort(int[] idx, int[] tmp, int[] marks, int lo, int hi) {
        if (lo >= hi) return;
        int mid = lo + (hi - lo) / 2;
        mergeSort(idx, tmp, marks, lo, mid);
        mergeSort(idx, tmp, marks, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (marks[idx[i]] >= marks[idx[j]]) {
                tmp[k++] = idx[i++];
            } else {
                tmp[k++] = idx[j++];
            }
        }
        while (i <= mid) tmp[k++] = idx[i++];
        while (j <= hi) tmp[k++] = idx[j++];
        for (int p = lo; p <= hi; p++) idx[p] = tmp[p];
    }

    public String[] rankStudents(String[] names, int[] marks) {
        int n = names.length;
        int[] idx = new int[n];
        int[] tmp = new int[n];
        for (int i = 0; i < n; i++) idx[i] = i;
        mergeSort(idx, tmp, marks, 0, n - 1);
        String[] res = new String[n];
        for (int i = 0; i < n; i++) res[i] = names[idx[i]];
        return res;
    }
}
