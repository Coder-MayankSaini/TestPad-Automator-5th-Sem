class Solution {
    public int orgDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(orgDepth(root.left), orgDepth(root.right));
    }
}
