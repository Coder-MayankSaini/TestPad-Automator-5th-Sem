class Solution {
    public int[] insertIntoSorted(int[] stack, int id) {
        if (stack == null || stack.length == 0) return new int[]{id};
        int n = stack.length;
        int[] res = new int[n + 1];
        int i = 0;
        while (i < n && stack[i] < id) {
            res[i] = stack[i];
            i++;
        }
        res[i] = id;
        while (i < n) {
            res[i + 1] = stack[i];
            i++;
        }
        return res;
    }
}
