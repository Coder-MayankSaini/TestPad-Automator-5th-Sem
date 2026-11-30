class Solution {
    public int[] sortedUnion(int[] a, int[] b) {
        List<Integer> list = new ArrayList<>();
        int i = 0, j = 0;
        while (i < a.length && j < b.length) {
            int val;
            if (a[i] < b[j]) {
                val = a[i++];
            } else if (b[j] < a[i]) {
                val = b[j++];
            } else {
                val = a[i++];
                j++;
            }
            if (list.isEmpty() || list.get(list.size() - 1) != val) {
                list.add(val);
            }
        }
        while (i < a.length) {
            int val = a[i++];
            if (list.isEmpty() || list.get(list.size() - 1) != val) list.add(val);
        }
        while (j < b.length) {
            int val = b[j++];
            if (list.isEmpty() || list.get(list.size() - 1) != val) list.add(val);
        }
        int[] res = new int[list.size()];
        for (int k = 0; k < list.size(); k++) res[k] = list.get(k);
        return res;
    }
}
