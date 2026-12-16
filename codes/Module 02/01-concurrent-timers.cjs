const start = Date.now();

function log(message) {
  const elapsed = Date.now() - start;

  console.log(`${elapsed}ms: ${message}`);
}

function requestA() {
  log("A started");

  setTimeout(() => {
    log("A completed");
  }, 3000);
}

function requestB() {
  log("B started");

  setTimeout(() => {
    log("B completed");
  }, 2000);
}

requestA();
requestB();

log("Main finished");