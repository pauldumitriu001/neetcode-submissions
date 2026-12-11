// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        let map = new Map();
        let ptr = head;
        let dummy = new Node();
        let prev = dummy;
        while(ptr){
            let newNode = new Node(ptr.val);
            map.set(ptr, newNode)
            ptr = ptr.next;
            prev.next = newNode;
            prev = prev.next;
        }
        ptr = head;
        while(ptr){
            map.get(ptr).random = map.get(ptr.random) || null
            ptr=ptr.next;
        }

        return dummy.next;
    }
}
