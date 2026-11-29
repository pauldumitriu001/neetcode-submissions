class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let output = [];
        let product = 1;
        //left output
        for(let i = 0; i < nums.length; i++){
            output[i] = product;
            product *= nums[i];
        }
        product = 1;
        //right output / combine
        for(let i = nums.length - 1; i >= 0; i--){
            output[i] = output[i] * product;
            product *= nums[i];
        }
        return output;
    }
}
