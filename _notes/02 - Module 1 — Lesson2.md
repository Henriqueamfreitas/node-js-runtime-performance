Example A — Array.map
console.log("A");

[1, 2, 3].map((number) => {
  console.log(number);
  return number * 2;
});

console.log("B");



Example B — setTimeout
console.log("A");

setTimeout(() => {
  console.log(1);
}, 1000);

console.log("B");

Before I explain how these mechanisms work, I want you to predict their behavior.

Do not execute either example yet.

L2.1. What is the exact output of Example A?
im goinf to treat this callback as sync
if callback is sync: A 1 2 3 B

L2.2. What is the exact output of Example B?
A B 1

L2.3. In each example, identify which function is the callback.
console.log(number)
return number * 2
and
console.log(1)

L2.4. Are callbacks necessarily asynchronous? Explain your reasoning.
i dont think so and accutaly think the first one is sync

L2.5. Consider this modified example:
console.log("A");

setTimeout(() => {
  console.log("B");
}, 1000);

const start = Date.now();

while (Date.now() - start < 5000) {}

console.log("C");


- What is the exact output? A 
after 1 second: B
after 4 seconds of B: C

- Does B appear after one second or approximately five seconds?
1 SECOND
- Why? I think the code is being processed and settimeout wokrs as an async function.. so, it process while the rest of the code proceeds.
but, the coe does not print anything because of the wait off 5 seconds. after 1 second, the async finishes and console its result
L2.6. Confidence level (0–100%).
80









After executing the experiment above, consider this new example:
function calculate() {
  console.log("B");

  const start = Date.now();

  while (Date.now() - start < 4000) {}

  console.log("C");
}

console.log("A");

setTimeout(() => {
  console.log("D");
}, 2000);

calculate();

console.log("E");


Do not execute this new example yet.

R1. What is the exact output? 
A
B 
  // 4 SECONDS PASS
C E D

R2. Which messages appear immediately, and which appear approximately four seconds later?
A B
C E D

R3. What does the call stack contain after three seconds, from bottom to top? Ignore internal runtime frames.
main
setTimeout
calculate

R4. After two seconds, the timer's requested delay has elapsed. Why can or can't its callback execute?
because it needs to wait for ths synchronous operations to finish

R5. Does setTimeout(fn, 2000) guarantee that fn executes exactly two seconds later?
no, as i explained above

R6. In your own words, what is run-to-completion?
you finsih all your sycnrhonous work to return the asycnrhonous results

R7. Confidence level (0–100%).
75







4. Final repair exercise
Consider this new example:
function printReport() {
  console.log("B");
}

function scheduleReport() {
  setTimeout(printReport, 1000);
  console.log("C");
}

console.log("A");

scheduleReport();

console.log("D");


Without executing the code, answer:

F1. What is the exact terminal output? A C D B

F2. What does the call stack contain immediately before printing C, from bottom to top?
main
scheduleReport
setTimeout

F3. During the remaining timer delay, is scheduleReport() still on the call stack? Why?
after c, i dont think so... after everything, the only thing that is is the callback printrReport

F4. Is printReport() the callback or is console.log("B") the callback?
printReport() is the callback

F5. Does the timer's waiting period itself occupy the main JavaScript execution thread?
no

F6. Explain run-to-completion again in your own words.
the sycnhronous proccess continues until the end without being interrupted by other proccesses

F7. Confidence level (0–100%).
70






4. Practical experiment — Inspect the actual call stack
Instead of relying on another theoretical explanation, let's inspect real stack traces.

Create 03-stack-inspection.cjs:
function report() {
  console.trace("Inside report");
}

function schedule() {
  console.trace("Before setTimeout");

  setTimeout(report, 2000);

  console.trace("After setTimeout");
}

schedule();

console.trace("End of main script");


Predict before executing
P1. In which order will the four trace messages appear?
Before setTimeout
main
schedule
setTimeout

After setTimeout
main
schedule
report

Inside report
main
schedule
return of settimeout

End of main script
main

P2. Will setTimeout() appear on the stack when "After setTimeout" is printed?
no

P3. Will schedule() appear on the stack when "Inside report" is printed?
yes

P4. Can Node.js have a pending timer without any user-defined function currently on the call stack?
yes

P5. What is the difference between an active function call and a pending asynchronous operation?
function being processed
pedind asynchronous can be already done, bbut it needs to wait for the synchornous code

Send me your predictions first. Afterward, we will execute:
node 03-stack-inspection.cjs









3. One final targeted exercise
Instead of another long checkpoint, I want to isolate your remaining misconception.
function task() {
  console.log("Task");
}

function register() {
  setTimeout(task, 3000);
}

register();

console.log("Finished");


Without executing the code, complete the following table. Describe the call stack from bottom to top, ignoring internal Node.js frames.
While setTimeout() is registering the timer	? 
bottom
main 
register 
top

Immediately after setTimeout() returns, but before register() returns	?
main
register

Immediately before printing "Finished"	?
nothing

Two seconds later, while the timer is still pending	?
nothing

Immediately before printing "Task"	?
task

Additional question: When task() executes, why is register() present or absent from the call stack?
register was jsut used to set the timeout

Confidence: 0–100%.
55












Without reviewing our previous explanations, answer these questions in your own words.

DR1. What is the call stack, and does it follow FIFO or LIFO?
its wahts the functions that the code are currently using and its dependencies (i know this is a weak defnition)
it follows the last in first out

DR2. What happens to a function's stack frame when the function returns?
it goes out of the stack

DR3. Are all callbacks asynchronous?
no

DR4. What is run-to-completion?
its the conecpt that all synchoronous functions must have completed to see the responses frm the async one (they can already have been proccessed, but it has to wait for the sync ones to finish)

DR5. Can an asynchronous timer's callback interrupt a synchronous computation that is currently executing on the same JavaScript thread?
no

3. Pending exercise — V1 and V2
This is exactly where we stopped on December 3.
function notify() {
  console.log("Notification");
}

function start() {
  setTimeout(notify, 2000);
}

start();

console.log("End");


V1. Describe the call stack at each of these moments, from bottom to top. Include the main script when it is active and ignore internal Node.js frames.
Moment	Call stack
Immediately before printing "End"	?
main
start

One second later, while the timer is pending	?
empty

Immediately before printing "Notification"	?
main
start
notification

V2. If the call stack is empty while the timer is pending, why doesn't the Node.js process terminate?
because it knows it has a callback


Confidence: 0–100%.
70










Script A
console.log("Started");

console.log("Finished");


Script B
console.log("Started");

setTimeout(() => {
  console.log("Timer");
}, 5000);

console.log("Finished");


Script C
console.log("Started");

setTimeout(() => {
  console.log("Timer");
}, 5000).unref();

console.log("Finished");


You haven't learned .unref() yet. I intentionally included it to introduce a new runtime mechanism after you make your predictions.
Prediction questions
For each script, complete this table without executing the code:
Question	Script A	Script B	Script C
Exact output	started finished | started finished timer | started timer finished
Approximate process lifetime	miliseconds | 5 seconds | 5 seconds (a few miliseconds more than B)
Does the process remain alive after printing "Finished"?	NO | Yes | no

P1. In Script B, immediately after the main script finishes, what does the call stack contain?
empty

P2. In Script B, immediately before the callback prints "Timer", what does the call stack contain? Ignore internal frames.
() => {
  console.log("Timer");
}

P3. What do you think .unref() does?
i think it makes the code waits for the 5 seconds to proceed

P4. Is an empty call stack sufficient to conclude that a Node.js process will terminate?
no, because it has the runtime/libuv 

P5. What is the difference between a process and a thread, in your own words?
a proccess is the whole program and a thread is a very specfifc part of it

Confidence: 0–100%.
70









Before executing the following new example, predict its behavior.
console.log("Started");

setTimeout(() => {
  console.log("A");
}, 1000).unref();

setTimeout(() => {
  console.log("B");
}, 3000);

console.log("Finished");


T1. What is the exact output?
Started Finished A B

T2. Approximately how long will the process remain alive?
3 SECONDS

T3. Will callback A execute even though its timer uses .unref()? Why?
Yes, because it does not wiat for its timer (1 second), but there is another time greater than this, so it will print

T4. What does the call stack contain at these moments, ignoring internal runtime frames?
Moment	Call stack (bottom → top)
Immediately before printing Finished
main

Immediately before printing A	?
() => {
  console.log("A");
}

Two seconds after startup	?
empty

Immediately before printing B	?
() => {
  console.log("B");
}

T5. In your own words, what does .unref() actually do?
it creates a way of 'disrespecting the timeout of the process and does not executing its callback' if the rest of the process has already been completed

Confidence: 0–100%.
85

