/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        let dummy = new ListNode()
        let ptr = dummy;
        let carry = 0;
        while(l1 || l2 || carry){
            let val1 = l1 ? l1.val : 0;
            let val2 = l2 ? l2.val : 0;
            let value = val1 + val2 + carry;
            carry = Math.floor(value / 10)
            ptr.next = new ListNode(value % 10);
            ptr=ptr.next
            if(l1)
                l1=l1.next;
            if(l2)
                l2=l2.next;
        }
        return dummy.next;
    }
}
