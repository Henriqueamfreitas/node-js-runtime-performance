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