class Solution {
    private void preorder(TreeNode node, java.util.List<Integer> res) {
        if (node == null) return;
        res.add(node.val);
        preorder(node.left, res);
        preorder(node.right, res);
    }

    public java.util.List<Integer> preorderTraversal(TreeNode root) {
        java.util.List<Integer> res = new java.util.ArrayList<>();
        preorder(root, res);
        return res;
    }
}
