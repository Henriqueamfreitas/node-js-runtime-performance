Section A — Technical understanding
A1. Explain the difference between:
- A Node.js process. it has its own memoery and stuff and is the entire program
- A thread. its part of the process
- The call stack. group of active functions that did not return yet with lifo
- The event loop, based on your current understanding. its what keeps the process up waiting for a loop

A2. Is a callback necessarily asynchronous? Explain and provide one synchronous callback example and one asynchronously scheduled callback example.
no
setTimeout(() => {

}, 2000)


A3. Explain run-to-completion in your own words.
a javascript code running cannot be interrupted by other async calls before its finished

A4. Can a Node.js process remain alive while its user JavaScript call stack is empty? Explain why and provide an example.
yes, and the event loop is resposnilble for that. it mantains the proccess açlive waiting for the callback
setTimeout(() => {
  console.log(2)
}, 2000)
console.log(1)


A5. Explain the difference between these two instructions:
setTimeout(callback, 5000);
this would neccesailry wait for the 5 seconds to execute

setTimeout(callback, 5000).unref();
in this, if you dont have another timeout greater or equal than 5000 without unref, the callback would not be executed as the event loop wouldnt mantain the proccess alive


A6. Explain what happens to the call stack when an exception propagates through multiple nested functions before reaching a catch block.
it pops the function until it reaches the function in the same 'level' as the try catch

A7. Why does the following exception handler fail?
try {
  setTimeout(() => {
    throw new Error("Failed");
  }, 1000);
} catch (error) {
  console.log("Handled");
}

because the try catch is in the main and the error is on the callback.... handled would not be printed

A8. Does the absence of the await keyword mean that a function call is non-blocking? Explain.
if by blocking you mean waiting for it to finish so the process can ccontninue exectuiing the code, it does not
a timer with a while loop does not jave an await and yet, its 'blocking'

Confidence: 0–100%.
65












Module 1 — Final Assessment: Section B
Practical application
Closed-book · Independent reasoning · No code execution
Objectives
- Predict execution order.
- Track active stack frames.
- Diagnose blocking behavior.
- Apply exception handling.
- Understand process termination.

B1 — Mixed execution
function transform(n) {
  console.log("T", n);
  return n * 2;
}

console.log("A");

setTimeout(() => {
  console.log("B");
  transform(5);
  console.log("C");
}, 1000);

const result = [1, 2].map(transform);

console.log("D", result);


B1.1. What is the exact terminal output?
A
T 1
T 2
D [2, 4]
B
T 5
C

B1.2. How many times is transform() invoked synchronously during the main script's execution?
2 TIMES... both of them inside the map

B1.3. Which callbacks execute during the main script, and which execute later?
transform during the main
() => {
  console.log("B");
  transform(5);
  console.log("C");
} later

B1.4. Complete the call-stack table, ignoring internal runtime frames but including map().
Moment	Stack (bottom → top)
Before printing T 1	?
main
map()
transform

500 milliseconds after startup	?
empty

Before printing B	?
() => {
  console.log("B");
  transform(5);
  console.log("C");
}

Before printing T 5	?
() => {
  console.log("B");
  transform(5);
  console.log("C");
}
transform

Before printing C	?
() => {
  console.log("B");
  transform(5);
  console.log("C");
}


B2 — CPU blocking and timer scheduling
console.log("A");

setTimeout(() => {
  console.log("B");
}, 1000); 

const start = Date.now();

while (Date.now() - start < 4000) {}

console.log("C");


B2.1. What is the exact output?
A C B

B2.2. Approximately when is each message printed?
MILISCONDS: A
4 SECONDS: C
4 SECONDS: B

B2.3. Why does the timer behave this way?
while is not async, so it makes it wait the 4 seconds. eventhough the setimtout is less than the timer, buecause of the run to comlpetion, its only printed after

B2.4. Is the main JavaScript thread available to handle another independently scheduled callback during the while loop?
no

B3 — Exception propagation
function validate() {
  throw new Error("Invalid");
}

function save() {
  validate();
  console.log("Saved");
}

setTimeout(() => {
  try {
    save();
    console.log("Completed");
  } catch (error) {
    console.log("Handled");
  }

  console.log("Finished");
}, 1000);

console.log("Started");


B3.1. What is the exact output?
started
Handled
Finished

B3.2. What is the call stack immediately before the exception is thrown?
() => {
  try {
    save();
    console.log("Completed");
  } catch (error) {
    console.log("Handled");
  }

  console.log("Finished");
}
save
vaildate

B3.3. What is the call stack immediately before "Handled" is printed?
() => {
  try {
    save();
    console.log("Completed");
  } catch (error) {
    console.log("Handled");
  }

  console.log("Finished");
}

B3.4. What is the expected process exit code? Why?
1, because it has one error

B4 — Production incident diagnosis
Imagine you maintain a Node.js API with two endpoints:
app.get("/report", (req, res) => {
  const start = Date.now();

  while (Date.now() - start < 10000) {}

  res.send("Report generated");
});

app.get("/health", (req, res) => {
  res.send("OK");
});


A user calls /report. One second later, another user calls /health.

B4.1. Can /health respond immediately while the report calculation is running in the same process and main JavaScript thread?
yes, because they are different threads. i thought it was yes, but since there was a problem, its not

B4.2. Which runtime mechanism explains this behavior?
run to completion?

B4.3. Would declaring the /report handler as async solve the problem?
no... while is a loop

B4.4. Describe how you would investigate this incident in production, using your current knowledge.
i would investigate which route was taking so long... then, after that, i would analyze it
if there is really use for this waiting in the route, i would try to understand why does a separate route has to wait for this one and solve it

You are not expected to know advanced profiling tools or implement a solution involving worker threads yet.

Overall confidence: 0–100%.
60









6. Final repair checkpoint
This is a focused verification, not another full assessment.
R1 — Request concurrency
Assume a single Node.js process running a typical Express application, without worker threads.

Three users simultaneously request three different endpoints.
- Does Express automatically create a new JavaScript thread for each request? no
- Can two synchronous route handlers execute JavaScript simultaneously on the main thread? no
- Can multiple requests remain in progress simultaneously if their handlers initiate non-blocking I/O?
Explain your reasoning. i dont know, we havent seen this yet, but im sure that must be a way 

R2 — Process exit code
function execute() {
  throw new Error("Failed");
}

try {
  execute();
} catch (error) {
  console.log("Recovered");
}

console.log("Finished");


What is the terminal output? What is the expected exit code? Why?
Recovered
Finished
0

R3 — Process lifetime
setTimeout(() => {
  console.log("A");
}, 5000).unref();

setTimeout(() => {
  console.log("B");
}, 2000);

console.log("C");

Predict the complete output, approximate process lifetime and explain whether callback A executes.
C B
+- 2 SECONDS
A callback dooes not execute because of unref... if the seecond timeout was greater or euqla than 5 secondss, it was one of the ways that a callback would be executed

R4 — Runtime components
Complete each sentence in your own words.
Component	Primary responsibility
Process	it has its own memory and runs a progrma
Thread	it run a specific set os tasks
Call stack	group of active functions that hasnt returned yet
Event loop	its what maintian a thread open even though the call stack is empty

R5 — Callback implementation
Write two small JavaScript examples from memory:
- A synchronously executed callback.
[1, 2,3,4,5,6].map(item => {
  console.log(item)
  return item * 6
})
- An asynchronously scheduled callback.
setTimeout(() => {
  console.log(1)  
}, 2000)
Explain what makes their execution behavior different.
the first one stops the exectuion of the rest of the code, while the second one is called after the sycnhrous calls have already returned

Confidence: 0–100%.
75 ((excluidng the frist one))