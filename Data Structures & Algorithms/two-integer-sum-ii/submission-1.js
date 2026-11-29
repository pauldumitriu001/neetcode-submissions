class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let left = 0;
        let right = numbers.length - 1;
        while(true){
            if(numbers[left] + numbers[right] === target)
                return [++left, ++right]
            
            if(numbers[left] + numbers[right] > target)
                right--;
            else{
                left++;
            }
        }
        return undefined;
    }
}
