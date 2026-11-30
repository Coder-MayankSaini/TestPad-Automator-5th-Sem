class Solution {
    public int deepestFolderLevel(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(deepestFolderLevel(root.left), deepestFolderLevel(root.right));
    }
}
