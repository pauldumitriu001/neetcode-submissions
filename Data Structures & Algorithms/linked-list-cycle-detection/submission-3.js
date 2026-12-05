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
        let tortoise = head;
        let hare = head;
        while(hare && hare.next){
            tortoise = tortoise.next;
            hare = hare.next.next;
            if(tortoise === hare)
                return true;
        } 
        return false;
    }
}
