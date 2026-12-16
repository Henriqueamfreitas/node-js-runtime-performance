function validatePatient() {
  console.log("C");

  throw new Error("Invalid patient");

  console.log("D");
}

function registerPatient() {
  console.log("B");

  validatePatient();

  console.log("E");
}

console.log("A");

try {
  registerPatient();
} catch (error) {
  console.log("F");
}

console.log("G");