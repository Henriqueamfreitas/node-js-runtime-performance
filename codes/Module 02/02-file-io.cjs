const fs = require("node:fs");

console.log("A");

fs.readFile(__filename, "utf8", (error, data) => {
  if (error) {
    console.log("Error");
    return;
  }

  console.log("B");
  console.log("File length:", data.length);
});

console.log("C");