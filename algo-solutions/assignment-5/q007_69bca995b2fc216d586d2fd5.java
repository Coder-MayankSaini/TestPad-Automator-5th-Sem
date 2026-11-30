class Solution {
    private int[] buildLPS(String pat) {
        int m = pat.length();
        int[] lps = new int[m];
        int len = 0, i = 1;
        while (i < m) {
            if (pat.charAt(i) == pat.charAt(len)) {
                lps[i++] = ++len;
            } else if (len != 0) {
                len = lps[len - 1];
            } else {
                lps[i++] = 0;
            }
        }
        return lps;
    }

    private int countKMP(String text, String pat) {
        int n = text.length(), m = pat.length();
        if (m > n) return 0;
        int[] lps = buildLPS(pat);
        int i = 0, j = 0, count = 0;
        while (i < n) {
            if (text.charAt(i) == pat.charAt(j)) {
                i++;
                j++;
                if (j == m) {
                    count++;
                    j = lps[m - 1];
                }
            } else if (j != 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
        return count;
    }

    public int[] countAll(String text, String[] patterns) {
        int[] res = new int[patterns.length];
        for (int i = 0; i < patterns.length; i++) {
            res[i] = countKMP(text, patterns[i]);
        }
        return res;
    }
}
