class Solution {
    public char firstNonRepeatedChar(String s) {
        if (s == null || s.isEmpty()) return '\0';
        int[] freq = new int[256];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i)]++;
        }
        for (int i = 0; i < s.length(); i++) {
            if (freq[s.charAt(i)] == 1) return s.charAt(i);
        }
        return '\0';
    }
}
