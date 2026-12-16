function callback() {
  console.log("Callback executed");
}

console.log("Before registration");

const handle = setImmediate(callback);

console.log("After registration");

console.log("Main finished");