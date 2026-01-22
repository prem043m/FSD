const Stack = require("./stack");
const Queue = require("./queue");

const s = new Stack();
s.push(10);
s.push(20);
console.log("s display:",s.display());
s.pop();
console.log("s display after pop:" ,s.display());

const q = new Queue();
q.enqueue(100);
q.enqueue(200);
console.log("queue display : ", q.display());
q.dequeue();