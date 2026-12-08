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