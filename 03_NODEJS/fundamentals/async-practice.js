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
    reject("Task failed");
  }
});

task
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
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
