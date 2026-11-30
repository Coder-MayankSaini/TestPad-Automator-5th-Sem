class Solution {
    public int hasSafePath(TreeNode root, int threshold) {
        return dfs(root, threshold) ? 1 : 0;
    }

    private boolean dfs(TreeNode node, long remaining) {
        if (node == null) return false;
        remaining -= node.val;
        if (node.left == null && node.right == null) {
            return remaining == 0;
        }
        return dfs(node.left, remaining) || dfs(node.right, remaining);
    }
}
