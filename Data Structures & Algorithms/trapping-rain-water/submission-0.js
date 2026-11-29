class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let resu = 0;
        let leftMax = [0];
        let rightMax = new Array(height.length).fill(0);

        //loop 1: Build left max array
        for(let i = 1; i < height.length; i++)
            leftMax[i] = Math.max(leftMax[i-1], height[i-1])

        //loop 2: build the right max array
        for(let i = height.length-2; i >= 0; i--)
            rightMax[i] = Math.max(rightMax[i+1], height[i+1])
        
        //loop 3: Build the water max array
        for(let i = 0; i < height.length; i++){
            let potentialMax = Math.min(leftMax[i], rightMax[i])
            if(potentialMax - height[i] > 0)
                resu += potentialMax - height[i]
        }
        return resu;
    }
}
