class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let resu = new Array(temperatures.length).fill(0);
        let stack = [];
        for(let i = 0; i < temperatures.length; i++){
            while(stack.length > 0){
                let top = stack[stack.length - 1]
                if(temperatures[i] <= temperatures[top]){
                    break;
                }
                resu[top] = i - top;
                stack.pop();
            }
            stack.push(i)
        }
        return resu;
    }
}
