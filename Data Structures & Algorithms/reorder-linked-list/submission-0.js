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
     * @return {void}
     */
    reorderList(head) {
        let toritose = head;
        let hare = head;
        while(hare && hare.next){
            toritose = toritose.next;
            hare = hare.next.next;
        }

        let secondHalf = toritose.next;
        toritose.next = null;
        let prev = null;
        //reverse second half
        while(secondHalf){
            let next = secondHalf.next;
            secondHalf.next = prev;
            prev = secondHalf;
            secondHalf = next;
        }

        let first = head
        let second = prev
        while(second){
            let temp1 = first.next;
            let temp2 = second.next;
            first.next = second;
            second.next = temp1;
            first = temp1;
            second = temp2
        }
        console.log(prev)
    }
}
