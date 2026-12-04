const initialTime = Date.now();

function log(message) {
  console.log(`${Date.now() - initialTime}ms: ${message}`);
}

log("A");

setTimeout(() => {
  log("B");
}, 1000);

const start = Date.now();

while (Date.now() - start < 5000) {}

log("C");