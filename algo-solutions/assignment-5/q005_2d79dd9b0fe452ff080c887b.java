class Solution {
    private int lowerBound(int[] marks, int x) {
        int lo = 0, hi = marks.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (marks[mid] >= x) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    public int[] countSmaller(int[] marks, int[] queries) {
        int[] res = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            res[i] = lowerBound(marks, queries[i]);
        }
        return res;
    }
}
