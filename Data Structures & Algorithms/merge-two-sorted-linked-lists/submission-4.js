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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        let dummy = new ListNode();
        let ptr = dummy;
        while(list1 && list2){
            if(list1.val <= list2.val){
                ptr.next = list1;
                list1=list1.next;
            }
            else{
                ptr.next=list2;
                list2=list2.next;
            }
            ptr=ptr.next;
        }
        if(list1)
            ptr.next=list1;
        if(list2)
            ptr.next=list2;
        return dummy.next;
    //     if(list1 === null)
    //         return list2;
    //     else if(list2 === null)
    //         return list1;

        
    //     let head;
    //     let a = list1;
    //     let b = list2;
    //     if(a.val <= b.val){
    //         head = new ListNode(a.val)
    //         a = a.next;
    //     }
    //     else {
    //         head = new ListNode(b.val)
    //         b = b.next;
    //     }
    //     let ptr = head;
    //     while(a !== null || b !== null){
    //         let next = new ListNode();
    //         if(b === null){
    //             ptr.next = a;
    //             break;
    //         }
    //         else if(a && a.val <= b.val){
    //             next.val = a.val
    //             a = a.next
    //         }
    //         else{
    //             next.val = b.val;
    //             b = b.next;
    //         }
    //         ptr.next = next;
    //         ptr = ptr.next
    //     } 
    //     return head;
    }
}
