function validatePatient() {
  console.log("C");

  throw new Error("Invalid patient");

  console.log("D");
}

function registerPatient() {
  console.log("B");

  validatePatient();

  console.log("E");
}

console.log("A");

try {
  registerPatient();
} catch (error) {
  console.log("F");
}

console.log("G");



This introduces a concept called stack unwinding.

Before I explain it, I want you to apply your existing knowledge of the call stack.
4. Prediction exercise
Do not execute the code yet.

E1. What is the exact terminal output?
A B C F G

E2. Which messages will never be printed? Why?
D E

E3. Complete the call-stack table from bottom to top, ignoring internal runtime frames.
Moment	Call stack
Immediately before printing B	?
main
registerPatient

Immediately before printing C	?
main
registerPatient
validatePatient

Immediately before throwing the error	?
main
registerPatient
validatePatient

Immediately before printing F	?
main
{
  console.log("F");
}

Immediately before printing G	?
main

E4. Does validatePatient() return normally?
no

E5. What do you think happens to the stack frames of validatePatient() and registerPatient() when the exception is thrown?
i think they are removed from the stack

E6. Why can the main script continue executing after the exception?
because the error was caught by the catch

E7. What would happen if we removed the try/catch and called registerPatient() directly? Would G be printed?
it would stop the procces and G would not be printed

Confidence: 0–100%.
75






console.log("A");

try {
  setTimeout(() => {
    console.log("B");

    throw new Error("Something failed");
  }, 1000);

  console.log("C");
} catch (error) {
  console.log("D");
}

console.log("E");


Do not execute this example yet.

T1. What is the exact output, excluding any automatically generated error messages?
A C E B D

T2. Will the catch block handle the exception?
Yes

T3. What does the call stack contain immediately before the exception is thrown?
{
    console.log("B");

    throw new Error("Something failed");
  }

T4. Is the main script's try/catch still active when the timer callback executes? Why?
ohhh, thats a good one... and i dont think its active

T5. What happens to the Node.js process after the exception?
it stops/breaks

Confidence: 0–100%.
85











5. Final exception handling exercise
I want you to repair the following implementation independently.
function generateReport() {
  throw new Error("Report generation failed");
}

try {
  setTimeout(() => {
    generateReport();
  }, 1000);
} catch (error) {
  console.log("Report failed");
}

console.log("Request completed");


R1. What is the output, excluding automatically generated error messages?
Request completed

R2. Why does the existing exception handler fail to catch the error?
because the main (where the only try catch is) is not on the call stack anymore

R3. Rewrite the code so that:
- The report is still generated after approximately one second.
- The error is handled successfully.
- "Report failed" is printed.
- The process does not terminate because of an uncaught exception.

function generateReport() {
  try {
    throw new Error("Report generation failed");
  } catch (e) {
    console.log("Report failed");
  }
}

setTimeout(() => {
  generateReport();
}, 1000);

console.log("Request completed");

R4. In your corrected implementation, what does the call stack contain immediately before the error is thrown and immediately before it is handled?
main
{
    generateReport();
  }

main

R5. What is the expected exit code of your corrected script, assuming there is no other work or error?
Request completed
Report failed

Confidence: 0–100%.
90












function save() {
  console.log("Saved");
}

function processReport() {
  save();
  console.log("Processed");
}

setTimeout(() => {
  processReport();
  console.log("Completed");
}, 1000);

console.log("Started");


Without executing this code, complete the following table.

Moment	Call stack (bottom → top)
Before printing Started
main

500 milliseconds later	?
main

Before printing Saved	?
{
  processReport();
  console.log("Completed");
}
processReport
save

Before printing Processed	?
{
  processReport();
  console.log("Completed");
}
processReport

Before printing Completed	?
{
  processReport();
  console.log("Completed");
}

V1. What is the exact terminal output?
Started
Completed
Saved
Processed

V2. Does the original main script reappear on the call stack when the timer callback executes? Why?
no, becayuse it has already finished

Confidence: 0–100%.
65










3. Delayed retrieval
Before reviewing yesterday's explanations, answer these five questions from memory.

DR1. What is the call stack?
its the functions that are open and have yet to return

DR2. What is run-to-completion?
its when a javascript process cant be interrupted by other clallbacks before it concludes itself

DR3. What is the difference between a process and a thread?
a process is a prógram running and a thread is a particular pcoesses of this program

DR4. What does .unref() do when called on a timer?
it allows for a callback of a timeout to not be executed if all the process has already been comleted but the timeout hasnt finsiehd... it does not mantain the thread open after the thread finishes

DR5. Why can't an outer try/catch catch an exception thrown inside a timer callback that executes later?
becasuie the main (wherre the try catch is) ius already out of the call stack

Keep your answers concise but technically precise.

4. Pending exercise from yesterday
This is exactly where we stopped.
function inner() {
  console.log("B");
}

function outer() {
  console.log("A");
  inner();
  console.log("C");
}

setTimeout(() => {
  console.log("D");
  outer();
  console.log("E");
}, 2000);

console.log("F");


Q1. What is the exact terminal output?
D E A B C F

Q2. Complete the following table, describing the call stack from bottom to top, including the main script when active and excluding internal runtime frames.
Moment	Call stack
Before printing F	?
main

One second after startup	?
empty

Before printing D	?
main
() => {
  console.log("D");
  outer();
  console.log("E");
}

Before printing A	?
main
() => {
  console.log("D");
  outer();
  console.log("E");
}
outer

Before printing B	?
main
() => {
  console.log("D");
  outer();
  console.log("E");
}
outer
inner

Before printing C	?
main
() => {
  console.log("D");
  outer();
  console.log("E");
}
outer

Before printing E	?
main
() => {
  console.log("D");
  outer();
  console.log("E");
}

Q3. Does scheduling a callback asynchronously change the synchronous behavior of the functions called inside it?
yes.... if there was only ouer in the timeout, the process would have been different

Q4. What keeps the process alive during the two-second delay?
i forgot the name (its in that image that shows everything inside node, like process etc)

Confidence: 0–100%.
55








After using the simulator, consider this new example:
function calculate() {
  console.log("X");
  return 20;
}

setTimeout(() => {
  console.log("Y");

  const result = calculate();

  console.log("Z", result);
}, 1000);

console.log("W");


Answer without running the code.

N1. What is printed during the main script's execution?
W
Y
X
Z, 20

N2. What is on the call stack 500 milliseconds later?
Empty

N3. Which function is invoked by the runtime after approximately one second?
{
  console.log("Y");

  const result = calculate();

  console.log("Z", result);
}

N4. What is the exact output of that callback, considering only its own execution?
Y
X
Z, 20

N5. What is the complete program output?
W
Y
X
Z, 20

N6. What is the call stack immediately before printing X?
{
  console.log("Y");

  const result = calculate();

  console.log("Z", result);
}
calculate

N7. Confidence level?
90









Consider this new example:
function validate() {
  console.log("B");
}

function save() {
  console.log("C");
  validate();
  console.log("D");
}

console.log("A");

setTimeout(() => {
  console.log("E");
  save();
  console.log("F");
}, 2000);

console.log("G");


Do not execute the code yet.

I1. What is the exact terminal output?
A
G
E
C
B
D
F

I2. Separate the output into these two categories:
Execution	Output
Main script	? A G
Timer callback, including nested calls	? E C B D F

I3. Complete the call-stack table from bottom to top.
Moment	Call stack
Before printing G	?
main

One second later	?
empty

Before printing E	?
{
  console.log("E");
  save();
  console.log("F");
}

Before printing C	?
{
  console.log("E");
  save();
  console.log("F");
}
save

Before printing B	?
{
  console.log("E");
  save();
  console.log("F");
}
save
validate

Before printing D	?
{
  console.log("E");
  save();
  console.log("F");
}
save

Before printing F	?
{
  console.log("E");
  save();
  console.log("F");
}

I4. What keeps the process alive after the main script finishes?
the loop introduced by the timer

I5. Why must save() finish before F is printed, even though it is called inside an asynchronously scheduled callback?
because save itslef its not asychronous

Confidence: 0–100%.
85