console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

setImmediate(() => {
  console.log("C");
});

console.log("D");