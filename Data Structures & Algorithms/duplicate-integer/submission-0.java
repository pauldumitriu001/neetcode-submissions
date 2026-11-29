class Solution {
    public boolean hasDuplicate(int[] nums) {
        HashMap<Integer, Integer> visited = new HashMap<Integer, Integer>();
        for(int i = 0; i < nums.length; i++){
            if(visited.containsKey(new Integer(nums[i])))
                return true;
            visited.put(new Integer(nums[i]), i);
            
        }
        return false;
    }
}
