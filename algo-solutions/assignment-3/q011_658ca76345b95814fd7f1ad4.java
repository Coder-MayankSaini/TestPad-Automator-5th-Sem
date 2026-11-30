class Solution {
    public int countDistinct(int[] nums) {
        if (nums == null || nums.length == 0) return 0;
        int[] sorted = java.util.Arrays.copyOf(nums, nums.length);
        java.util.Arrays.sort(sorted);
        int count = 1;
        for (int i = 1; i < sorted.length; i++) {
            if (sorted[i] != sorted[i - 1]) count++;
        }
        return count;
    }
}
