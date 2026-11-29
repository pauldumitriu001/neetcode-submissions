class Solution {
    public int[] twoSum(int[] nums, int target) {
        for(int i = 0; i < nums.length; i++){
            for(int j = 0; j < nums.length; j++){
                if(i == j)
                    continue;
                if(nums[i] + nums[j] == target){
                    return (i < j) ? new int[]{i, j} : new int[]{j, i};
                }
            }
        }
        return null;
    }
}
