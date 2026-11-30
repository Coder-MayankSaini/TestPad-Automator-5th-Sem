class Solution {
    public int compress(char[] chars) {
        int write = 0;
        int i = 0;
        while (i < chars.length) {
            char current = chars[i];
            int count = 0;
            while (i < chars.length && chars[i] == current) {
                i++;
                count++;
            }
            chars[write++] = current;
            if (count > 1) {
                String s = Integer.toString(count);
                for (int k = 0; k < s.length(); k++) {
                    chars[write++] = s.charAt(k);
                }
            }
        }
        return write;
    }
}
