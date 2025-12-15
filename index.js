const fs = require("fs");

// Read full JSON
const inputData = JSON.parse(fs.readFileSync("input.json", "utf8"));

// Get test case number from command line
// Example: node index.js 1
const arg = process.argv[2];

if (!arg) {
  console.log("❌ Error: Please enter test case number (1 or 2)");
  console.log("Usage: node index.js 1");
  process.exit(1);
}

// Convert number → testcase key
const TESTCASE_TO_RUN = arg === "1" ? "testcase1" :
                        arg === "2" ? "testcase2" : null;

if (!TESTCASE_TO_RUN) {
  console.log("❌ Invalid test case number. Use 1 or 2 only.");
  process.exit(1);
}

const data = inputData[TESTCASE_TO_RUN];

// Convert from any base → decimal
function convert(base, value) {
  return parseInt(value, base);
}

// Extract roots from JSON
function getRoots(obj) {
  const roots = [];
  for (let key in obj) {
    if (key !== "keys") {
      let base = parseInt(obj[key].base);
      let val = obj[key].value;
      roots.push(convert(base, val));
    }
  }
  return roots;
}

// Main logic here
let roots = getRoots(data);

console.log( "k:", data.keys.k);
