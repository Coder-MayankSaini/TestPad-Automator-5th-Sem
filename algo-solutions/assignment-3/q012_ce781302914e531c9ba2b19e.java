class Solution {
    public int[] mutualFriends(int[] list1, int[] list2) {
        if (list1 == null || list2 == null || list1.length == 0 || list2.length == 0) {
            return new int[0];
        }
        int[] small = list1.length <= list2.length ? list1 : list2;
        int[] large = list1.length <= list2.length ? list2 : list1;
        java.util.HashSet<Integer> set = new java.util.HashSet<>();
        for (int x : small) set.add(x);
        int[] buf = new int[set.size()];
        int idx = 0;
        for (int x : large) {
            if (set.remove(x)) {
                buf[idx++] = x;
            }
        }
        int[] res = java.util.Arrays.copyOf(buf, idx);
        java.util.Arrays.sort(res);
        return res;
    }
}
