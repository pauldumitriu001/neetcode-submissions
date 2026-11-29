class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let left = 0;
        let right = nums.length - 1;
            console.log(`nums[left]=${nums[left]}\tnums[right]=${nums[right]}`)

        while(nums[left] > nums[right]){
            let middle = Math.floor((right + left) / 2);
            if(nums[middle] > nums[right]){
                left = middle + 1;
            }
            else {
                right = middle;
            }
            console.log(`nums[left]=${nums[left]}\tnums[right]=${nums[right]}`)
        }
        return nums[left];
    }
}
