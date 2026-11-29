class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        if(this.keyStore.get(key) === undefined)
            this.keyStore.set(key, [{value, timestamp}])
        else
            this.keyStore.get(key).push({value, timestamp})
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        let arr = this.keyStore.get(key) ?? [];
        let left = 0
        let right = arr.length-1;
        let prev = ""
        // console.log(`Looking for ${timestamp}`)
        while(left <= right){
            let middle = Math.floor((right + left) / 2)
            // console.log(`left=${left}\tright=${right}\tmiddle=${middle}`)
            // console.log(`left=${arr[left].timestamp}\tright=${arr[right].timestamp}\tmiddle=${arr[middle].timestamp}`)
            if(arr[middle].timestamp === timestamp)
                return arr[middle].value
            
            if(arr[middle].timestamp < timestamp){
                prev = arr[middle].value
                left = middle + 1;
            }
            else
                right = middle - 1;
        }
        return prev;
    }
}
