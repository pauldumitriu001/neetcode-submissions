class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let data = [];
        let resu = 0;
        let lastFleetTime = 0;

        for(let i = 0; i < position.length; i++){
            data.push({
                index: i,
                position: position[i],
                speed: speed[i],
                time: (target-position[i])/speed[i]
                })
        }

        data.sort((a, b) => {
            return b.position - a.position;
        })

        for(let i = 0; i < data.length; i++){
            if(data[i].time > lastFleetTime){
                lastFleetTime = data[i].time;
                resu++;
            }
        }
        return resu;
    }
}
