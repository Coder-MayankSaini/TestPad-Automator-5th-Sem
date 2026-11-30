class Solution {
    public int[] naiveSearch(String text, String pat) {
        int n = text.length(), m = pat.length();
        List<Integer> matches = new ArrayList<>();
        for (int i = 0; i <= n - m; i++) {
            int j = 0;
            while (j < m && text.charAt(i + j) == pat.charAt(j)) {
                j++;
            }
            if (j == m) matches.add(i);
        }
        int[] res = new int[matches.size()];
        for (int i = 0; i < matches.size(); i++) res[i] = matches.get(i);
        return res;
    }
}
