Consider the following JavaScript code:
function b() {
  console.log("B");
}

function a() {
  console.log("A1");
  b();
  console.log("A2");
}

console.log("START");
a();
console.log("END");


Q1.1 — Prediction

What is the exact output?
START
A1
B
A2
END

Q1.2 — Mechanism

What is the call stack, and what is its responsibility during this program's execution?
What is a call stack... im terrible with names, so peghaps, i know what it its, just not the name
maybe its the next function to be executed?

Q1.3 — Execution trace
Immediately before each console.log executes, which functions are on the call stack?
Log	Call stack (bottom → top)
START	? a()
A1	? b()
B	? a()
A2	? none
END	? none
i dont know

Q1.4 — Transfer
Imagine that b() takes five seconds to complete because it performs a computationally expensive synchronous operation.
Can a() execute its final console.log before b() finishes? Why?
yes, it will execute, because there is no await int (b)

Q1.5 — Confidence
How confident are you in your answers (0–100%)?
60%




Diagnostic — Question 2 of 5
Topic: Event loop and Promise scheduling

Consider the following JavaScript code:
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");


Q2.1 — Prediction
What is the exact output, in order?
A
D
B
C

Q2.2 — Mechanism
Explain why the messages are printed in that order.
A AND B DOES NOT NEED ARE SYNCHRONOUS 
B AND C ARE ASYNCHRONOUS

Q2.3 — Event loop
What is the event loop? What problem does it solve in Node.js?
I dont jknow what is this

Q2.4 — Transfer
Imagine we add a synchronous computation that takes five seconds:
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

const start = Date.now();

while (Date.now() - start < 5000) {
  // Expensive synchronous computation
}

console.log("D");


Answer the following:
- Does the output order change? the same
- When will B and C be printed? after d (more than 5 seconds)
- Why does this happen?
because the loop stops the proccess

Q2.5 — Confidence
How confident are you in your answers (0–100%)?
40

Remember: do not run the code yet.





Diagnostic — Question 3 of 5
Topic: Async/await and execution behavior

Consider the following code:
async function getData() {
  console.log("B");

  await Promise.resolve();

  console.log("C");
}

console.log("A");

getData();

console.log("D");


Q3.1 — Prediction
What is the exact output, in order? A, B, C, D

Q3.2 — Mechanism
Explain why the messages are printed in that order.
Beacsue there is an await there

Q3.3 — Understanding await
When JavaScript encounters an await, what exactly stops executing?
im not sure if it stops exectuing the code.. i think it only stops execuiting what depend on them

Does it pause:
- The current async function? yes
- The entire Node.js process? no
- The thread executing JavaScript? no
- Something else?

Explain your reasoning.

Q3.4 — Production scenario
Imagine you have two endpoints in the same Node.js process:
app.get("/patients", async (req, res) => {
  const patients = await database.query(
    "SELECT * FROM patients"
  );

  res.json(patients);
});

app.get("/health", (req, res) => {
  res.send("OK");
});


The database query takes five seconds.

At the same time, another user sends a request to /health.

Assume the database client uses asynchronous I/O, and there are no other bottlenecks.
1. Can Node.js respond to /health before the database query finishes? yes
2. Why? nbecause of the async
3. What would change if we replaced the database query with a synchronous calculation that takes five seconds? it would not allow to respond the /health before the query finishes

Q3.5 — Confidence
How confident are you in your answers (0–100%)?
55%



Diagnostic — Question 4 of 5
Topic: I/O-bound vs CPU-bound operations

Imagine that you have a Node.js backend with four different operations.
Operation	Description
A	Waiting for a PostgreSQL query
B	Calculating millions of mathematical operations in JavaScript
C	Waiting for an external hospital API to respond
D	Sorting a very large array in JavaScript

Q4.1 — Classification
Classify each operation as either CPU-bound or I/O-bound.
no idea what even i/o bound is
guessing: b and d are cpu and the others are io (im confident on the cpu)

Also, explain what these two terms mean in your own words.


Q4.2 — Concurrency
Imagine that you receive 100 simultaneous HTTP requests.

Each request needs to perform one of the following operations:
- Scenario A: Wait one second for an external API.
- Scenario B: Perform one second of synchronous mathematical calculations in JavaScript.
Assume a single Node.js process, no worker threads, sufficient external API capacity and negligible additional overhead.
Approximately how long would it take to complete all 100 requests in each scenario?
secnario a: 100 seconds
sencario b?:: i think less because there is no need to wait
Explain why.

Q4.3 — Does async solve everything?
Consider this code:
async function calculate() {
  const start = Date.now();

  while (Date.now() - start < 5000) {
    // CPU-intensive synchronous work
  }

  return "Finished";
}

calculate();

console.log("Hello");

Answer the following:
1. Will "Hello" be printed immediately or after five seconds?
immediatelly

2. Does declaring calculate() as async prevent it from blocking other operations?
  no

3. Why?
its missing an wait

Q4.4 — Node.js and threads
Imagine a colleague tells you:
Node.js is single-threaded, so it cannot perform multiple operations concurrently.
Do you agree or disagree? Explain your understanding.
  i disagree, because i dont think it would no be so popular if thats the case

Q4.5 — Confidence
How confident are you in your answers (0–100%)?
65%






Diagnostic — Question 5 of 5
Topic: Runtime primitive selection and production troubleshooting

This final question is closer to your everyday responsibilities as a backend engineer.
Q5.1 — Production incident
Your monitoring dashboard shows the following changes after deploying a new feature that generates PDF reports.
CPU utilization25% → 95%


API p99 latency200ms → 6s


Database query latency35ms → 36ms


Memory utilization45% → 47%



Simulated production metrics for this exercise.Even endpoints unrelated to PDF generation are becoming slow.

Answer:
1. What is your main hypothesis? i think there is some operation that is takiing too long (of course, somthing using a lot of cpu) and its impacting all requests increasing p99 latency

2. Why might unrelated endpoints become slow?
  because node is using more capacity to attend this slow request

3. How would you investigate and confirm the root cause?
  logs to see what request(s) has increased its time of response and then investugate them further

4. How would you solve the problem?
  logs to see what request(s) has increased its time of response and then investugate them further. it would depend on what this showed me

Q5.2 — Worker threads
Have you heard of Node.js worker threads?
very little

Explain, to the best of your knowledge:
- What are they? its what node uses to process your code
- What problem do they solve? lots of rquests in a short period of time
- Would they be useful in the PDF generation scenario? you can add more workers temporailry

Q5.3 — Parallel requests
Consider this code:
const patient = await getPatient();
const hospital = await getHospital();
const doctor = await getDoctor();


Each function takes approximately one second and uses asynchronous network I/O. None depends on another function's result.
1. Approximately how long does this code take? 3
2. Can you make it faster? yes, use promisse al
3. If so, rewrite the code.
  await Promise.all(
    const patient = await getPatient();
    const hospital = await getHospital();
    const doctor = await getDoctor();
  )
  something like that

4. Could your solution become problematic if you had 10,000 operations instead of three?
  yes.. this exectues the 3 of them simultaneouly.... executing 3 is 'easy'... 10 thousand not so much

Q5.4 — Large files
Your API needs to process a 5 GB CSV file, but your Node.js container has a memory limit of 512 MB.

How would you implement this functionality without exceeding the memory limit?
dont know... add more threads?
You do not need to write code. Explain your approach.

Q5.5 — Confidence
How confident are you in your answers (0–100%)?
50%






6. Initial repair checkpoint
Before we move to Lesson 2, I want to establish whether the call-stack explanation has corrected your most fundamental misconception.

Consider this new example:
function calculate() {
  console.log("2");

  const start = Date.now();

  while (Date.now() - start < 3000) {}

  console.log("3");

  return 42;
}

function handleRequest() {
  console.log("1");

  const result = calculate();

  console.log("4", result);
}

handleRequest();

console.log("5");


Without executing the code, answer:

R1. What is the exact output?
1
2
5
3
'4', 42

R2. Which messages will appear before the three-second computation, and which will appear afterward?
before
1
2
5
after
3
'4', 42

R3. What does the call stack contain during the while loop, from bottom to top?
top
main
calculate()
handlkerequest()


R4. Why does handleRequest() wait for calculate() to finish even though there is no await?
becasuye of the timeout

R5. Define the call stack in your own words, without copying my explanation.
its basically whats been executed now and what will be executed ... the top has priority

Confidence: 0–100%.
70

PS C:\Users\henri\Downloads\node-js-runtime-performance> node --version
>> pnpm --version
>> git --version
v22.23.2
10.15.1
git version 2.44.0.windows.1













DR1. What is the call stack?
its a stack of functions being used on that moment with fifo

DR2. What is the difference between synchronous and asynchronous execution?
synchronous you need to wait for the code to be processed to go to the next
if you have an async, you can proccess other sync infos while processing the async

DR3. Does an ordinary synchronous function require await to finish before its caller continues?
no

DR4. Consider the following code:
function processReport() {
  console.log("B");

  const start = Date.now();

  while (Date.now() - start < 4000) {}

  console.log("C");
}

console.log("A");

processReport();

console.log("D");


Answer:
- What is the exact output? A B C D
- Which messages appear immediately? A B
- Which messages appear approximately four seconds later? C D
- What does the call stack contain during the while loop, from bottom to top?
processReport
main

- Why does the program behave this way?
the interval is a sync operation, so the code below must wait the interval 

DR5. What is your confidence level (0–100%)?
95








Step 3 — Independent prediction
Consider this new example:
function second() {
  console.log("C");
  return 10;
}

function first() {
  console.log("B");

  const value = second();

  console.log("D", value);

  return value * 2;
}

console.log("A");

const result = first();

console.log("E", result);


Do not execute this second example yet.

Answer:

E1. What is the exact terminal output? A B C D,10 E,20

E2. What does the call stack contain immediately before printing C, from bottom to top?
main
first
second

E3. What does the call stack contain immediately before printing D?
main
first

E4. Can E be printed before second() returns? Why?
no, because there is just synchoronous operations and e depend on result, that depends on first, that depends on the return of the second

E5. Does any function in this example require await to guarantee its execution order?
NO

E6. What is your confidence level (0–100%)?
85




I want to test whether you understand execution order independently of data dependencies.

Consider this example:
function generateReport() {
  console.log("B");

  const start = Date.now();

  while (Date.now() - start < 3000) {}

  console.log("C");
}

console.log("A");

generateReport();

console.log("D");


Notice that generateReport() does not return a useful value, and D does not depend on its result.

Without executing the code, answer:

F1. What is the exact output? A B C D

F2. Can D be printed while generateReport() is still executing? Why, considering there is no data dependency?
NO. It only have synchronous operations and xecuted after genrateReport and thus it cant

F3. What is the difference between FIFO and LIFO, and which one describes the call stack?
lifo
first in first out -> its kind like a normal line - you arrive first, you leave first
last in frst out - its kind of getting in and out of a crowded bus ... you are the last to enter but the frist to leave

F4. What happens to a function's stack frame when the function returns?
it disappears from it

F5. What is your confidence level?
80

PS C:\Users\henri\Downloads\node-js-runtime-performance> node 01-synchronous.cjs
1
2
3
4 42
5