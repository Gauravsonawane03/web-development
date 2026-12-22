const fs = require("node:fs");
const fileName = process.argv[2];
if (!fileName) {
  console.error("Please provide a file name");
  process.exitcode = 1;
} else {
  fs.readFile(fileName, "utf8", (err, data) => {
    if (err) {
      console.error("Unable to read file:", err.message);
      process.exitCode=1;
      return;
    }
    console.log(data);
  });
}
