class Solution {
    public int minNotes(int amount) {
        int[] denoms = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1};
        int count = 0;
        for (int d : denoms) {
            count += amount / d;
            amount %= d;
        }
        return count;
    }
}
