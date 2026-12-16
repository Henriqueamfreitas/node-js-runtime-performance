function report() {
  console.log("Inside report");
}

function schedule() {
  console.log("Before setTimeout");

  setTimeout(report, 2000);

  console.log("After setTimeout");
}

schedule();

console.log("End of main script");