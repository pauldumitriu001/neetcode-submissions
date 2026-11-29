class MinStack {
    stack = null;
    minElement = null;
    constructor() {
        this.stack = [];
        this.minElement = [Number.MAX_SAFE_INTEGER];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val);
        if(this.minElement[0] >= val)
            this.minElement.unshift(val);
    }

    /**
     * @return {void}
     */
    pop() {
        if(this.stack[this.stack.length - 1] === this.minElement[0])
            this.minElement.shift();
        return this.stack.pop();
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack[this.stack.length-1]
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.minElement[0];
    }
}
