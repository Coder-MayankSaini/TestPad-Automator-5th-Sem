class Solution {
    private void inorder(TreeNode node, java.util.List<Integer> res) {
        if (node == null) return;
        inorder(node.left, res);
        res.add(node.val);
        inorder(node.right, res);
    }

    public java.util.List<Integer> inorderTraversal(TreeNode root) {
        java.util.List<Integer> res = new java.util.ArrayList<>();
        inorder(root, res);
        return res;
    }
}
