5. Initial diagnostic — Module 2
Consider the following simulated backend operations.
function requestA() {
  console.log("A started");

  setTimeout(() => {
    console.log("A completed");
  }, 3000);
}

function requestB() {
  console.log("B started");

  setTimeout(() => {
    console.log("B completed");
  }, 2000);
}

requestA();
requestB();

console.log("Main finished");


Do not execute the code yet.

M2Q1. What is the exact terminal output?
A started
B started
Main finished
A completed
B completed

M2Q2. Approximately how long will the entire program take to finish?
3 seconds

M2Q3. Does requestA() need to finish waiting for its timer before requestB() can begin?
no

M2Q4. What is on the user JavaScript call stack one second after startup?
empty

M2Q5. Are the two timer operations concurrent? Are their JavaScript callbacks executing in parallel?
i think the timer are executed paralel, in a sense that, after a cmompleted is printed, b completed does not wait more 2 sceoncds to be printed

M2Q6. If JavaScript is not executing either callback during the first second, what do you think is responsible for tracking the pending timers?
the loop

Confidence: 0–100%.
65










PS C:\Users\henri\Downloads\node-js-runtime-performance> node ".\codes\Module 02\01-concurrent-timers.cjs"
0ms: A started
7ms: B started
7ms: Main finished
2020ms: B completed
3021ms: A completed



After completing the experiment, analyze this variation without executing it.
console.log("A");

setTimeout(() => {
  console.log("B");

  setTimeout(() => {
    console.log("C");
  }, 2000);

}, 1000);

setTimeout(() => {
  console.log("D");
}, 2500);

console.log("E");


This introduces one important variation: not all timers are registered at startup.

T1. What is the exact terminal output?
A
E
B
D
C

T2. Approximately when is each message printed?
Message	Time since startup
A	miliseconds
B	1 second
C	3 seconds
D	2,5 seconds
E	miliseconds

T3. Approximately how long does the process remain alive?
3 seconds

T4. Is the timer responsible for printing C registered immediately when the main script executes?
no

T5. What is on the user JavaScript call stack 1.5 seconds after startup?
empty

T6. Are the timer callbacks executing concurrently in the sense of overlapping JavaScript execution, or are they executing sequentially?
the 1000 and 2500 are overlapping but 1000 and 2000 are sequential

Confidence: 0–100%.
75










Before executing it, answer: code on codes/Module 02/02-file-io.cjs

P1. What is the exact output order, ignoring the numerical file length?
A
B
File Lenght, number of lenght
C

P2. Does fs.readFile() need to finish reading the file before C is printed?
Yes, because its a blocking i/o operation

P3. Is the main JavaScript thread continuously executing JavaScript instructions to read the file while the operation is pending?
no

P4. What does the user JavaScript call stack contain immediately before B is printed?
main
fs.readFile

P5. Is reading the file CPU-bound or I/O-bound? Explain your reasoning.
i/o... you receive something and return soemthing ... input output

P6. Could another HTTP request be handled while an asynchronous file-reading operation is pending?
without other workers, no, because its io blocking

Confidence: 0–100%.
55








DR1. What is the call stack?
its th group of active functions that havent returned yet

DR2. What is run-to-completion?
a node js process cannot be interrupted by another one until it finishes

DR3. What is the difference between concurrency and parallelism?
concurrency does not allow 2 proccess happening at the same time, whie paralelism does

DR4. What is the difference between CPU-bound and I/O-bound operations?
in and out operation (?) does not consume many cpui and its normally associated with soemthing that gets value from outside.... cpu uses the capacity of the machine to process it

DR5. Can an I/O operation be either blocking or non-blocking?
yes

DR6. What is the responsibility of the event loop?
keep the process alive even thouhg the call stack is empty

3. Code prediction
Consider this example:
function calculate() {
  console.log("B");
  return 10;
}

console.log("A");

setTimeout(() => {
  console.log("C");
  const result = calculate();
  console.log("D", result);
}, 2000);

console.log("E");


P1. What is the exact terminal output?
A
E
C
B D, 10

P2. What does the call stack contain at each moment, from bottom to top?
Moment	Call stack
Before printing E	?
main

One second after startup	?
empty

Before printing C	?
() => {
  console.log("C");
  const result = calculate();
  console.log("D", result);
}

Before printing B	?
() => {
  console.log("C");
  const result = calculate();
  console.log("D", result);
}
calculate

Before printing D	?
() => {
  console.log("C");
  const result = calculate();
  console.log("D", result);
}

P3. Does calculate() execute asynchronously because it is called inside a timer callback?
calculate is only exectued after c

Confidence: 0–100%.
75









Experiment A
const fs = require("node:fs");

console.log("A");

const data = fs.readFileSync(__filename, "utf8");

console.log("B", data.length);

console.log("C");


Experiment B
const fs = require("node:fs");

console.log("A");

fs.readFile(__filename, "utf8", (error, data) => {
  if (error) throw error;

  console.log("B", data.length);
});

console.log("C");


Both programs perform essentially the same file-reading operation. The difference is how the main JavaScript thread waits for the result.

Analogy: Imagine taking your car to a mechanic. You can either remain at the garage until the repair finishes or leave and receive a phone call when it is ready. The repair is the same operation; your availability during that operation is different.
Prediction exercise
Before running either program, complete the table:
Question	Experiment A	Experiment B
Exact output order	A B, 10, C | A C B,10
CPU-bound or I/O-bound?	IO IO (both processing files?)
Blocking or non-blocking?	blocking non blocking
Can another request handler execute while the file is being read?	no	yes
Call stack immediately before printing B, ignoring internal frames	main/ fs.readFileSync	| (error, data) => {
  if (error) throw error;

  console.log("B", data.length);
}

Q1. If both file operations take five seconds, approximately when will C be printed in each experiment?
a will be in 5 seconds and b a couple miliseconds

Q2. Does non-blocking I/O require you to manually create a worker thread?
i dont know

Q3. What is the fundamental difference between these two implementations?
the first one the fileread is sync and its async in the second one

Confidence: 0–100%.
60
















4. Prediction exercise
Experiment A — Main script
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

setImmediate(() => {
  console.log("C");
});

console.log("D");


P1. What is the expected output?
A
D
C
B

P2. In which phase will B execute?
Timer

P3. In which phase will C execute?
check

P4. Are you certain which of B and C executes first? Explain why.
acctualy, i thought it was b first, because you said that it depends where they are scehduled to see which one is first... since b is first, i thought it was first. but then, i llok at the image and saw that check is executed eralier than timer


Experiment B — Inside an I/O callback
const fs = require("node:fs");

console.log("A");

fs.readFile(__filename, () => {
  console.log("B");

  setTimeout(() => {
    console.log("C");
  }, 0);

  setImmediate(() => {
    console.log("D");
  });

  console.log("E");
});

console.log("F");


P5. What is the expected output?
A
F
B
E
C
D

P6. What is the call stack immediately before printing E?
() => {
  console.log("B");

  setTimeout(() => {
    console.log("C");
  }, 0);

  setImmediate(() => {
    console.log("D");
  });

 
P7. In which event loop phase will D execute?
TIMER

P8. What is the fundamental difference between Experiment A and Experiment B?
Its that the settimepout and setimediate are inside another callback

Confidence: 0–100%.
65













5. Short verification questions
After executing the experiments, answer:
- V1. Does registering a callback first guarantee that it executes first?
based on B, yes

- V2. Does setImmediate() execute synchronously?
no
- V3. Which phase executes setImmediate() callbacks?
timer 

- V4. Why is the ordering predictable in Experiment B but not Experiment A?
because the check phase runs before the timer... i just dont undertsand for sure whats the difference that beteween the 2 of them besides being called inside a callback

Confidence: 0–100%.
50







code on codes/Module 02/07-immediate-registration.cjs
Before executing, answer:
1. What is the exact terminal output?
Before registration
After registration
Main finished
Callback executed

2. When After registration is printed, has setImmediate() returned?
NO

3. At that same moment, has callback() executed?
NO

4. Does setImmediate() need to remain on the call stack while its callback is pending?
NO



Consider:
const handle = setImmediate(() => {
  console.log("Hello");
});

console.log(handle);


How could JavaScript print handle if setImmediate() had not already returned it?
BECAUSE IT HAS ALREADY RETURNED, JUST THE CALLBACK THAT HASNT BEEN EXECTUED YET





Final verification
Before moving on to microtasks, answer these four questions without reviewing your notes:
1. What is the responsibility of the event loop?
Its to manage the callbacks

2. Which phase executes setImmediate() callbacks?
check

3. Which phase executes setTimeout() callbacks?
timer

4. When both are registered inside an fs.readFile() callback, which executes first, and why?
setImmediate because the check phase comes before in this case

Confidence: 0–100%.
80