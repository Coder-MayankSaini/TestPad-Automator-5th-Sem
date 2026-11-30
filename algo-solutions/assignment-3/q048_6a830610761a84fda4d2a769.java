class Solution {
    public boolean searchBST(TreeNode root, int val) {
        TreeNode curr = root;
        while (curr != null) {
            if (curr.val == val) return true;
            curr = val < curr.val ? curr.left : curr.right;
        }
        return false;
    }
}
