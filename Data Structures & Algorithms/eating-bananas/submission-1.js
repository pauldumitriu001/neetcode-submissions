class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let upperBound = 0;
        let lowerBound = 1;
        let k;
        for(let i = 0; i < piles.length; i++){
            upperBound = Math.max(upperBound, piles[i])
        }

        while(lowerBound < upperBound){
            k = Math.floor((upperBound + lowerBound) / 2)
            let hoursSpent = 0;
            for(let pile of piles){
                hoursSpent += Math.ceil(pile / k);
            }
            
            if(hoursSpent > h)
                lowerBound = k + 1;
            else
                upperBound = k
        }
        
        return lowerBound;
    }
}
