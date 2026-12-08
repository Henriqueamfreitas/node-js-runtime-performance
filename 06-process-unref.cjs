console.log("Started");

setTimeout(() => {
  console.log("Timer");
}, 5000).unref();

console.log("Finished");