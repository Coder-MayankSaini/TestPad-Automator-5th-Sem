class Solution {
    public int minArrows(int[][] balloons) {
        if (balloons.length == 0) return 0;
        Arrays.sort(balloons, (a, b) -> Integer.compare(a[1], b[1]));
        int arrows = 1;
        int arrowPos = balloons[0][1];
        for (int i = 1; i < balloons.length; i++) {
            if (balloons[i][0] > arrowPos) {
                arrows++;
                arrowPos = balloons[i][1];
            }
        }
        return arrows;
    }
}
