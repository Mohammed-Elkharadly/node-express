const { readFileSync, writeFileSync } = require('fs');

// synchronous
console.log('start');

// Returns the contents of the path
// The encoding option is ignored if data is a buffer
// If the path does not exist, an empty string is returned
// Synchronously reads the entire contents of a file.
const first = readFileSync('./content/first.txt', 'utf8');

const second = readFileSync('./content/subfolder/test.txt', 'utf8');

// console.log(first);
// console.log(second);

writeFileSync(
  './content/result-sync.txt',
  `here is the result : ${first}, ${second}`,
  { flag: 'a' } // flag 'a' means append to the file instead of overwriting it
);
console.log('end');
console.log('start new task');

