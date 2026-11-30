class Solution {
    public int[] commonISBNs(int[] isbn1, int[] isbn2) {
        if (isbn1 == null || isbn2 == null || isbn1.length == 0 || isbn2.length == 0) {
            return new int[0];
        }
        int[] small = isbn1.length <= isbn2.length ? isbn1 : isbn2;
        int[] large = isbn1.length <= isbn2.length ? isbn2 : isbn1;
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
