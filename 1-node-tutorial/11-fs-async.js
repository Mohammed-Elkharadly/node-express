const { readFile, writeFile } = require('fs');

console.log('start');

readFile('./content/first.txt', 'utf8', (err, result) => {
  // result is the data that returned from the path file => './content/first.txt'
  if (err) {
    console.log(err);
    return;
  }
  const first = result;
  readFile('./content/subfolder/test.txt', 'utf8', (err, result) => {
    if (err) {
      console.log(err);
      return; // return is important here to stop the execution of the code
    }
    const second = result;
    // writeFile is an asynchronous function
    // Asynchronously writes data to a file, replacing the file if it already exists.
    writeFile(
      './content/result-async.txt',
      `Here is the result : ${first} ${second}`,
      (err, result) => {
        if (err) {
          console.log(err);
          return; // return is important here to stop the execution of the code
        }
        console.log(result);
        console.log('done with this code');
      }
    );
  });
});

console.log('start new task');
