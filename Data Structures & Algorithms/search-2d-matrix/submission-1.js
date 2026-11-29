class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let top = 0;
        let bottom = matrix.length - 1;
        while(top !== bottom){
            let lastElementTop = matrix[top][matrix[top].length - 1]
            if(lastElementTop < target)
                top++;
            else{
                bottom--;
            }
        }

        let left = 0;
        let right = matrix[top].length - 1;
        let middle = Math.ceil((right + left) /2);

        while(left <= right){
            if(matrix[top][middle] === target)
                return true;
            if(matrix[top][middle] > target)
                right--;
            else
                left++;
            middle = Math.ceil((right + left) /2);
        }
        return false;
    }
}
