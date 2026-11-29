class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set(nums);
        let longest = 0;
        let start = 0;
        for(let num of set){
            if(!set.has(num-1)){
                start = num;
                while(set.has(num + 1))
                    num++;
                longest = Math.max(longest, num - start + 1)
            }
        }
        return longest;
    }
}
