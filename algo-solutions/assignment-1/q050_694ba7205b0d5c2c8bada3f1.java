class Solution {
    public int countSubsequences(int[] nums) {
        Set<String> unique = new HashSet<>();
        backtrack(nums, 0, new ArrayList<>(), unique);
        return unique.size();
    }

    private void backtrack(int[] nums, int start, List<Integer> path, Set<String> unique) {
        if (path.size() >= 2) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < path.size(); i++) {
                if (i > 0) sb.append(',');
                sb.append(path.get(i));
            }
            unique.add(sb.toString());
        }
        for (int i = start; i < nums.length; i++) {
            if (path.isEmpty() || nums[i] >= path.get(path.size() - 1)) {
                path.add(nums[i]);
                backtrack(nums, i + 1, path, unique);
                path.remove(path.size() - 1);
            }
        }
    }
}
