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
     * @return {boolean}
     */
    hasCycle(head) {
        while(head !== null){
            if(Number.isInteger(head.val)){
                head.val += 0.5;
                head = head.next;
            }
            else
                return true
        }
        return false;
    }
}
