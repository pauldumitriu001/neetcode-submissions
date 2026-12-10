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
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {

        let slow = head;
        let fast = head;
        for(let i = 0; i < n - 1; i++){
            fast = fast.next;
        }
        let prev;
        while(fast.next){
            prev = slow;
            slow = slow.next;
            fast = fast.next;
        }
        console.log(head)
        console.log(prev)
        console.log(slow)
        !prev ? head = slow.next : prev.next = slow.next;
        console.log(head)
        return head;
    }
}
