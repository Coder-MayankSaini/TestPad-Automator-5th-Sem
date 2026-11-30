class Solution {
    public int[] commonCourses(int[] courses1, int[] courses2) {
        if (courses1 == null || courses2 == null) return new int[0];
        java.util.Set<Integer> set1 = new java.util.HashSet<>();
        for (int c : courses1) {
            set1.add(c);
        }
        java.util.Set<Integer> common = new java.util.TreeSet<>();
        for (int c : courses2) {
            if (set1.contains(c)) {
                common.add(c);
            }
        }
        int[] res = new int[common.size()];
        int idx = 0;
        for (int c : common) {
            res[idx++] = c;
        }
        return res;
    }
}
