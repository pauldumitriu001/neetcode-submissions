class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const stack = [];
        for(let i = 0; i < tokens.length; i++){
            // console.log(`val=${tokens[i]}\tstack=${stack}`)
            if (!/^[+\-*/]$/.test(tokens[i])){
                stack.push(parseInt(tokens[i]))
            }
            else{
                let operand1 = stack.pop();
                let operand2 = stack.pop();
                if(tokens[i] === '+'){
                    stack.push(operand1 + operand2)
                }
                else if(tokens[i] === '-'){
                    stack.push(operand2 - operand1)
                }
                else if(tokens[i] === '*'){
                    stack.push(operand1 * operand2)
                }
                else if(tokens[i] === '/'){
                    stack.push(Math.trunc(operand2 / operand1))
                }
            }
        }
        return stack[0];
    }
}
