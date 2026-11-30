class Solution {
    public int numIdenticalPairs(int[] nums) {
        Map<Integer, Integer> freq = new HashMap<>();
        int count = 0;
        for (int x : nums) {
            int c = freq.getOrDefault(x, 0);
            count += c;
            freq.put(x, c + 1);
        }
        return count;
    }
}
