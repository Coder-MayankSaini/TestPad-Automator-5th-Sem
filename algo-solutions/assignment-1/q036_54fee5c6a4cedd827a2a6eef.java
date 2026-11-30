class Solution {
    public String toggleCase(String s) {
        if (s == null) return "";
        char[] arr = s.toCharArray();
        for (int i = 0; i < arr.length; i++) {
            char c = arr[i];
            if (Character.isUpperCase(c)) {
                arr[i] = Character.toLowerCase(c);
            } else if (Character.isLowerCase(c)) {
                arr[i] = Character.toUpperCase(c);
            }
        }
        return new String(arr);
    }
}
