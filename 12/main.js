const Stack = require("./stack");
const Queue = require("./queue");

// Stack usage
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log("Stack:", stack.display());
stack.pop();
console.log("Stack after pop:", stack.display());

// Queue usage
const queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
console.log("Queue:", queue.display());
queue.dequeue();
console.log("Queue after dequeue:", queue.display());
