function calculate() {
  console.log("2");

  const start = Date.now();

  while (Date.now() - start < 3000) {}

  console.log("3");

  return 42;
}

function handleRequest() {
  console.log("1");

  const result = calculate();

  console.log("4", result);
}

handleRequest();

console.log("5");