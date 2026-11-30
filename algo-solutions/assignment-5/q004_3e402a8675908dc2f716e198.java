class Solution {
    public long maxWater(int[] height) {
        int l = 0, r = height.length - 1;
        long best = 0;
        while (l < r) {
            long area = (long) (r - l) * Math.min(height[l], height[r]);
            if (area > best) best = area;
            if (height[l] < height[r]) l++;
            else r--;
        }
        return best;
    }
}
