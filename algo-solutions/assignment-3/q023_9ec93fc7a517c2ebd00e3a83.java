class Solution {
    public char firstUniqueVisitor(String s) {
        if (s == null || s.isEmpty()) return '#';
        int[] freq = new int[256];
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c < 256) freq[c]++;
        }
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c < 256 && freq[c] == 1) return c;
        }
        return '#';
    }
}
