class Solution {

    public String extractYCoordinate(String coords) {
        int start = coords.indexOf("Y:");
        if (start == -1) return "";
        start += 2;
        StringBuilder sb = new StringBuilder();
        while (start < coords.length() && Character.isDigit(coords.charAt(start))) {
            sb.append(coords.charAt(start));
            start++;
        }
        return sb.toString();
    }
}
