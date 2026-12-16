function generateReport() {
  try {
    throw new Error("Report generation failed");
  } catch (e) {
    console.log("Report failed");
  }
}

setTimeout(() => {
  generateReport();
}, 1000);

console.log("Request completed");