const readFile = require("./fileReader");
const fileName = process.argv[2];
if (!fileName) {
  console.error("Please provide a file name");
  process.exitCode = 1;
} else {
  readFile(fileName);
}
