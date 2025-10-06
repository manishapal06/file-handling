// index.js
const { readFileData, appendFileData } = require('./fileOperations');

// Step 1: Read initial file content
console.log("Initial File Content:");
readFileData();

// Step 2: Append new data after a short delay (to ensure async order)
setTimeout(() => {
  appendFileData();
}, 1000);

// Step 3: Read updated content after another short delay
setTimeout(() => {
  console.log("Updated File Content:");
  readFileData();
}, 2000);
