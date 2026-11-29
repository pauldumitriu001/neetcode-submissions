class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let left = 0;
        let right = nums.length - 1;
        let middle = Math.ceil((right + left) / 2)
        while(left <= right){
            if(nums[middle] === target)
                return middle;

            if(nums[middle] > target)
                right = middle - 1;
            else
                left = middle + 1
            middle = Math.ceil((right + left) / 2)
        }
        return -1;
    }
}
