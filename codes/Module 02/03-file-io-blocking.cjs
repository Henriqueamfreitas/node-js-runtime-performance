const fs = require("node:fs");

console.log("A");

const data = fs.readFileSync(__filename, "utf8");

console.log("B", data.length);

console.log("C");