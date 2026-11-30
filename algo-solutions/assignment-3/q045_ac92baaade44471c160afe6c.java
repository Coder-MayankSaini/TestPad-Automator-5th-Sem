class Solution {
    public int isBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE) ? 1 : 0;
    }

    private boolean validate(TreeNode node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
}
