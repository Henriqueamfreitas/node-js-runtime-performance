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






1. Delayed retrieval — 3 minutes
Without reviewing yesterday's explanations:

DR1. What is the responsibility of the event loop?
it manages when the delayable functions should be executed

DR2. Which phases process callbacks associated with setTimeout(), setImmediate() and fs.readFile()?
setTimeout() timer
setImmediate() check
fs.readFile() main

DR3. Can a scheduling function return before its registered callback executes?
yes and it should

DR4. If a timer and an immediate callback are registered inside an I/O callback, which executes first and why?
immediate callback, because its inside the io callback (im still not sure how to diferenitate besides being inside a callback)

2. Pending exercise — Promise microtasks
This is exactly where we stopped yesterday.
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve(42).then((value) => {
  console.log("C", value);
});

console.log("D");

P1. What is the exact terminal output?
A
D
B
C, 42

P2. Is the Promise's callback executed synchronously because the Promise is already fulfilled?
NO

P3. Which scheduling mechanism is responsible for executing B?
timer

P4. Which scheduling mechanism is responsible for executing C?
timer?

P5. What is on the call stack immediately before printing C?
(value) => {
  console.log("C", value);
}

P6. Could the Promise callback interrupt a synchronous four-second while loop in the main script?
no

Confidence: 0–100%. 50












PS C:\Users\henri\Downloads\node-js-runtime-performance> node ".\codes\Module 02\08-promise-microtasks.cjs"
A
D
C 42
B

Now consider two already-fulfilled Promises:
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

Promise.resolve().then(() => {
  console.log("D");
});

console.log("E");


Without executing the code:
- Q1. What is the exact output?
A
E
C
D
B

- Q2. What does the microtask queue contain immediately before printing E?
() => {
  console.log("D");
}
() => {
  console.log("C");
}
I DONT KNOW IF THEY OPERATE fifo or lifo. i know that c enters first, but i dont know if they also levae it first

- Q3. Does either Promise callback interrupt the main script?
no

- Q4. Why does B execute before or after the Promise callbacks?
because the microtask queue exectues earlier than the timer

Confidence: 0–100%.
70









3. Training plan
Round	Exercise
1	Identify scheduling mechanisms
2	Recall them in reverse
3	Predict mixed execution
4	Apply them to an unfamiliar backend scenario
5	Delayed retrieval in our next session
Round 1 — Identify the mechanism
For each instruction, identify where its callback executes: poll, check, timers or microtask queue.
// A
setInterval(() => console.log("A"), 1000);

// B
Promise.resolve().then(() => console.log("B"));

// C
fs.readFile("patients.json", () => console.log("C"));

// D
setImmediate(() => console.log("D"));

// E
setTimeout(() => console.log("E"), 0);


Send me your answers in this format:
A: timer
B: microtask queue
C: poll
D: check
E: timer

Confidence: 90





Answer without consulting your notes
R2.1. Name two functions that schedule callbacks for the timers phase.
settimeout setinterval

R2.2. Name one function associated with the check phase.
setimmediate

R2.3. Name one asynchronous file operation associated with the poll phase.
async js.reaadile, somehitng like that

R2.4. Name one JavaScript mechanism that schedules a microtask.
async callback

R2.5. Is the execution of the main script itself an event loop phase?
no

R2.6. Is the microtask queue FIFO or LIFO? What about the call stack?
fifo and lifo for the call stack

R2.7. Can the poll phase execute a callback while another callback is performing synchronous calculations on the same JavaScript thread?
no

Confidence: 0–100%.75














Round 3 — Predict mixed execution
Consider the following code:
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

  Promise.resolve().then(() => {
    console.log("E");
  });

  console.log("F");
});

console.log("G");


Do not execute it yet.

R3.1. What is the exact terminal output?
A
B
F
G
E
D
C

R3.2. Complete the table:
Message	Execution context or scheduling mechanism
A	main
B	main callback
C	timer
D	check
E	microtasks
F	main callback
G	main

R3.3. Immediately before printing F, have the following functions already returned?
- setTimeout() yes
- setImmediate() yes
- .then() yes

R3.4. Immediately before printing F, have any of their registered callbacks executed?
no

R3.5. Why does the Promise callback execute before or after the setImmediate() callback?
because its inside an i/o callback

R3.6. What does the user JavaScript call stack contain immediately before printing E?
() => {
    console.log("E");
}

Confidence: 0–100%. 70








4. Targeted repair exercise
Before advancing to Round 4, let's verify those two misconceptions with a shorter example.
const fs = require("node:fs");

console.log("A");

fs.readFile(__filename, () => {
  console.log("B");

  Promise.resolve().then(() => {
    console.log("C");
  });

  console.log("D");
});

Promise.resolve().then(() => {
  console.log("E");
});

console.log("F");


Without executing the code, answer:

T1. What is the exact terminal output?
A
F
E
B
D
C

T2. Which messages are printed during the main script's execution?
A F

T3. Which messages are printed during the file-reading callback's execution?
B D

T4. Is the Promise callback responsible for printing E executed before or after the file-reading callback? Why?
I suppose its before because the microtask phase is executed before the timer one

T5. Can C be printed before D? Why?
No, because it finishes the 'poll' part of the timer to then execute the microtask of the timer phaase?

Confidence: 0–100%.
65









4. Final microtask verification
I want to establish whether you understand microtask checkpoints independently of event loop phases.
console.log("A");

Promise.resolve().then(() => {
  console.log("B");

  Promise.resolve().then(() => {
    console.log("C");
  });

  console.log("D");
});

Promise.resolve().then(() => {
  console.log("E");
});

console.log("F");


Notice that there are no timers or file operations in this example.

V1. What is the exact terminal output?
A
F
B
D
C
E

V2. Complete the microtask queue below, from first to last:
Moment	Microtask queue
Immediately before printing F	?
I DONT KNOW IF ITS EMPTY OR WITH THE 2 CALLBACKS

Immediately before printing B	?
I DONT KNOW IF ITS EMPTY OR WITH THE 2 CALLBACKS

Immediately before printing D	?
I DONT KNOW IF ITS EMPTY OR WITH THE 2 CALLBACKS

Immediately before printing E	?
() => {
  console.log("E");
}

Immediately before printing C	?
() => {
    console.log("C");
}
() => {
  console.log("E");
}

Do not include a callback that is already executing in the queue.

V3. Can C interrupt the callback responsible for printing B and D?
NO

V4. Is the microtask queue an event loop phase?
NO

Confidence: 0–100%. 75









I made a misstake last time and did not pay attnetion that there was a promise inside a promise
5. Focused practice
Let's isolate FIFO without timers, I/O or event loop phases.
queueMicrotask(() => {
  console.log("A");

  queueMicrotask(() => {
    console.log("B");
  });
});

queueMicrotask(() => {
  console.log("C");

  queueMicrotask(() => {
    console.log("D");
  });
});

console.log("E");


queueMicrotask() directly schedules a callback in the same microtask queue we've been studying.

R1. What is the exact output?
E
A
C
B
D

R2. Complete the queue:
Moment	Queue (first → last)
Before printing E	A -> C
Before printing A	A -> C
Before printing C	C
Before printing B	B -> D
Before printing D	D

R3. When a microtask schedules another microtask, does the new microtask join the front or the back of the queue?
The back

Confidence: 0–100%.
95









Round 4 — Backend application
Imagine an Express application with this endpoint:
app.get("/report", (req, res) => {
  console.log("Request received");

  fs.readFile("./report.json", (error, data) => {
    console.log("File loaded");

    setTimeout(() => {
      console.log("Timer completed");
    }, 0);

    setImmediate(() => {
      console.log("Immediate completed");
    });

    Promise.resolve().then(() => {
      console.log("Promise completed");
    });

    res.send("Report available");

    console.log("Response sent");
  });

  console.log("Handler finished");
});


Assume the file is read successfully, only one request is made, and we are ignoring unrelated framework and runtime activity.
Questions
R4.1. What is the exact order of the six following execution messages, plus "Response sent"?
Request received
Handler finished
File loaded
Response sent
Promise completed
Immediate completed
Timer completed

R4.2. While the file is being read, can Node.js execute another request handler on the same JavaScript thread?
no

R4.3. Is res.send() called before or after the Promise callback executes?
if the callback is the readFile one, its while the callback of this part is executing

R4.4. Which scheduling mechanisms are responsible for the following callbacks?
- File reading: poll
- Timer: timer
- Immediate: check
- Promise: microtasks

R4.5. What does the microtask queue contain immediately before printing "Response sent"?
() => {
      console.log("Promise completed");
    }

R4.6. What does the microtask queue contain immediately before printing "Promise completed"?
empty

Confidence: 0–100%.
75








4. Final targeted concurrency exercise
Consider two endpoints in the same Node.js process:
app.get("/report", (req, res) => {
  fs.readFile("./report.json", (error, data) => {
    res.send(data);
  });
});

app.get("/health", (req, res) => {
  res.send("OK");
});


Assume the file-reading operation takes five seconds. One second after a user requests /report, another user requests /health.

C1. Can /health respond before /report?
yes

C2. Does the /report handler remain on the call stack during the five-second file-reading operation?
no

C3. Does Express need to create a separate JavaScript thread for /health to respond?
no

C4. What would change if we replaced fs.readFile() with fs.readFileSync()?
it would change my previous answers
health would have to wiat 5 for /report to complete to answer
/report would remian in the callstack becasue the readfile would not have returned yet
express would need to create a separate javascript thread to respond if it did not want to wiat for the report one to finish

C5. Can two requests be in progress concurrently without their JavaScript instructions executing in parallel?
yes

Confidence: 0–100%.
80
