// Stack Module
class Stack {
    constructor() {
        this.items = [];
    }

    push(element) {
        this.items.push(element);
    }

    pop() {
        return this.items.pop();
    }

    display() {
        return this.items;
    }
}

module.exports = Stack;
