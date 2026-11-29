class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let counter = {}; //counter object
        let resu = [];


        //count the occurences of each integer in nums and store result in counter
        for(let i of  nums){
            counter[i] = (counter[i] || 0) + 1;
        }
        //Go through counters value set and return the largest amount (k=1)
        for(let i = 0; i < k; i++){
            let max = -1;
            let maxInt = null;
            for(let [key, value] of Object.entries(counter)){
                // console.log(`Key=${key}\tValue=${value}\tMax=${max}`)
                if(value > max){
                    maxInt = key;
                    max = value;
                }
            }
            resu.push(maxInt);
            counter[maxInt] = -1;
        }
        //Max is pointing to the highest 

        return [resu];
    }
}
