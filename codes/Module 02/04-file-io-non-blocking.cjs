const fs = require("node:fs");

console.log("A");

fs.readFile(__filename, "utf8", (error, data) => {
  if (error) throw error;

  console.log("B", data.length);
});

console.log("C");