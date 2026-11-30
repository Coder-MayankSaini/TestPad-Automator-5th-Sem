class Solution {
    public boolean hasTriplet(int[] arr, int k) {
        int n = arr.length;
        for (int i = 0; i < n - 2; i++) {
            long target = (long) k - arr[i];
            int l = i + 1, r = n - 1;
            while (l < r) {
                long sum = (long) arr[l] + arr[r];
                if (sum == target) return true;
                if (sum < target) l++;
                else r--;
            }
        }
        return false;
    }
}
