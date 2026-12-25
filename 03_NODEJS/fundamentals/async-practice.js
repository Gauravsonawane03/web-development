const fs = require("node:fs/promises");
//Callback and timer example
console.log("A");
setTimeout(() => {
  console.log("B");
}, 0);
console.log("C");
setTimeout(() => {
  console.log("D");
}, 0);

console.log("E");

//Promise creation and error handling
console.log("Promise example:");

const task = new Promise((resolve, reject) => {
  const success = false;

  if (success) {
    resolve("Task completed");
  } else {
    reject(new Error("Task failed"));
  }
});

task
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error.message);
  });

//Promise chaining
Promise.resolve(5)
  .then((value) => {
    console.log(value);
    return value * 2;
  })
  .then((value) => {
    console.log(value);
    return value + 3;
  })
  .then((value) => {
    console.log(value);
  });

//Async/Await
async function getData(success) {
  if (success) {
    return "Data Loaded";
  } else {
    throw new Error("Failed to load data");
  }
}

// Success handling
getData(true)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error.message);
  });

// Error handling
getData(false)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error.message);
  });
//Async/Await with try/catch
async function displayData(success) {
  try {
    const result = await getData(success);
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}
displayData(true);
displayData(false);
// Promise-based file reading
async function readFileAsync(fileName) {
  try {
    const data = await fs.readFile(fileName, "utf-8");
    console.log(data);
  } catch (error) {
    console.error(error.message);
  }
}
readFileAsync("sample.txt");
