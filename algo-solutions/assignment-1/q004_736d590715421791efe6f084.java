class Solution {
    public boolean isPalindrome(String s) {
        if (s == null) return true;
        int l = 0, r = s.length() - 1;
        while (l < r) {
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) {
                return false;
            }
            l++;
            r--;
        }
        return true;
    }
}
