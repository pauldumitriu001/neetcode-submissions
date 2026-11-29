class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let resu = [];
        let sorted = nums.sort((a, b) => {
            return a - b;
        });

        for(let i = 0; i < sorted.length - 1; i++){

            //skip duplicates
            if(i > 0 && sorted[i] === sorted[i - 1])
                continue;
            let left = i + 1;
            let right = sorted.length - 1;
            while(left < right){

                //found triplet
                if(sorted[left] + sorted[right] === -1 * sorted[i]){
                    resu.push([sorted[i], sorted[left++], sorted[right--]])

                    //skip duplicates on LHS
                    while(left < right && sorted[left] === sorted[left - 1])
                        left++;
                    
                    //skip duplicates on RHS
                    while(left < right && sorted[right] === sorted[right + 1])
                        right--;
                }
                else if(sorted[left] + sorted[right] > -1 * sorted[i]){
                    right--;
                }
                else
                    left++;
            }
        }
        return resu;
    }
}
