class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = []
        for(let c of s){
            if(c === '(' || c === '{' || c === '[')
                stack.unshift(c)
            
            // console.log(`c=${c}\tstack=${stack}`)
            if( c === ')'){
                if(stack.shift() !== '(') return false;
            }
            else if( c === '}'){
                if(stack.shift() !== '{') return false;
            }
            else if( c === ']'){
                if(stack.shift() !== '[') return false;
            }
        }
        if(stack.length > 0) return false;
        return true;
    }
}
