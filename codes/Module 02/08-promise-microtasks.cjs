console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve(42).then((value) => {
  console.log("C", value);
});

console.log("D");