class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let resu = -1;
        let left = 0;
        let right = heights.length - 1;
        while(left < right){
            let h = Math.min(heights[left], heights[right])
            let w = right - left;
            resu = Math.max(h * w, resu);
            if(heights[left] < heights[right]) left++;
            else right--;
        }
        return resu;
    }
}
