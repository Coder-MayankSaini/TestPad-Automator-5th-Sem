class Solution {
    public String[] mirrorQueue(String[] arr) {
        if (arr == null) return new String[0];
        int n = arr.length;
        String[] res = new String[2 * n];
        for (int i = 0; i < n; i++) {
            res[i] = arr[i];
            res[2 * n - 1 - i] = arr[i];
        }
        return res;
    }
}
