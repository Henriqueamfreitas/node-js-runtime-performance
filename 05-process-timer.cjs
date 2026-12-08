console.log("Started");

setTimeout(() => {
  console.log("Timer");
}, 5000);

console.log("Finished");



/*
Observation	Script A	Script B	Script C
Actual output	sent the script started finished | started finished Timer | started finished
Total milliseconds	milisconeds | 5 seconds | miliseconds
Was the timer callback executed?	does not have one, so no | yes  | no
*/