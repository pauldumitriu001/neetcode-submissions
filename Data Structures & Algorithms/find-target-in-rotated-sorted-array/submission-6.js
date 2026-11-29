class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        if(nums.length === 1)
            return (nums[0] === target) ? 0 : -1;
    
        let left = 0;
        let right = nums.length - 1;
        console.log(`nums[left]=${nums[left]}\tnums[right]=${nums[right]}`)

        while(left < right){
            let middle = Math.floor((right + left) / 2);
            if (nums[middle] === target)
                return middle;
            else if(nums[left] === target)
                return left
            else if(nums[right] === target)
                return right

            //Find the interval to shrink
            if(nums[left] < nums[middle]){
                if(target > nums[left] && target < nums[middle])
                    right = middle 
                else
                    left = middle + 1
            }
            else {
                if(target > nums[middle] && target < nums[right])
                    left = middle + 1
                else
                    right = middle
            }
        console.log(`nums[left]=${nums[left]}\tnums[right]=${nums[right]}`)
        }
        return -1;
    }
}
