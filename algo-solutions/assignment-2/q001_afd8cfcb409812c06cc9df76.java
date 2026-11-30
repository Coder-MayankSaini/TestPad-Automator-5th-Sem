class Solution {
    public int[] intersection(int[] nums1, int[] nums2) {
        java.util.Set<Integer> set1 = new java.util.HashSet<>();
        for (int x : nums1) set1.add(x);
        java.util.Set<Integer> common = new java.util.TreeSet<>();
        for (int x : nums2) {
            if (set1.contains(x)) common.add(x);
        }
        int[] res = new int[common.size()];
        int idx = 0;
        for (int x : common) res[idx++] = x;
        return res;
    }
}
