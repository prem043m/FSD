// Queue Module
class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(element) {
        this.items.push(element);
    }

    dequeue() {
        return this.items.shift();
    }

    display() {
        return this.items;
    }
}

module.exports = Queue;
