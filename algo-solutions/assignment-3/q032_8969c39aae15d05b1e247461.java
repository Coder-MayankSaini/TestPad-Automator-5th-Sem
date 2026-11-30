class Solution {
    public int supplyChainLength(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(supplyChainLength(root.left), supplyChainLength(root.right));
    }
}
