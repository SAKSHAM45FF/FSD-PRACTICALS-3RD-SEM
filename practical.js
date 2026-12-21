
const fs = require('fs');

// 1. CREATE FILE
fs.writeFileSync('demo.txt', 'Hello, this is my first file!');
console.log("File created successfully");

// 2. READ FILE
let data = fs.readFileSync('demo.txt', 'utf8');
console.log("File Data:", data);

// 3. UPDATE FILE
fs.appendFileSync('demo.txt', '\nThis is updated content.');
console.log("File updated successfully");

// Read updated data
let updatedData = fs.readFileSync('demo.txt', 'utf8');
console.log("Updated Data:", updatedData);

// 4. DELETE FILE
fs.unlinkSync('demo.txt');
console.log("File deleted successfully");
