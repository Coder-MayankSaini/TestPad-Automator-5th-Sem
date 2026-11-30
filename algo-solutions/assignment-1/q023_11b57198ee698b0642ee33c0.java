class Solution {
    public ListNode deleteDuplicates(ListNode head) {
        ListNode dummy = new ListNode(0, head);
        ListNode prev = dummy;
        while (prev.next != null && prev.next.next != null) {
            if (prev.next.val == prev.next.next.val) {
                int dupVal = prev.next.val;
                ListNode cur = prev.next;
                while (cur != null && cur.val == dupVal) {
                    cur = cur.next;
                }
                prev.next = cur;
            } else {
                prev = prev.next;
            }
        }
        return dummy.next;
    }
}
