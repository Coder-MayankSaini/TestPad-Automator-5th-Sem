class Solution {
    public int[] findMinMax(TreeNode root) {
        TreeNode minNode = root;
        while (minNode.left != null) minNode = minNode.left;
        TreeNode maxNode = root;
        while (maxNode.right != null) maxNode = maxNode.right;
        return new int[]{minNode.val, maxNode.val};
    }
}
