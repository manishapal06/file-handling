// fileOperations.js
const fs = require('fs');

// Function to read data from data.txt
function readFileData() {
  fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) {
      // If file doesn't exist, create it dynamically
      if (err.code === 'ENOENT') {
        console.log("File not found. Creating a new file...");
        fs.writeFile('data.txt', 'This is the original content.\n', (writeErr) => {
          if (writeErr) console.error("Error creating file:", writeErr);
          else console.log("New file created with initial content.\n");
        });
      } else {
        console.error("Error reading file:", err);
      }
    } else {
      if (data.trim() === '') {
        console.log("File is empty.\n");
      } else {
        console.log("File Content:\n" + data + "\n");
      }
    }
  });
}

// Function to append data to data.txt
function appendFileData() {
  const contentToAppend = "This is Appended data\n";
  fs.appendFile('data.txt', contentToAppend, (err) => {
    if (err) {
      console.error("Error appending data:", err);
    } else {
      console.log("Appending data...\n");
    }
  });
}

// Export the functions
module.exports = { readFileData, appendFileData };
