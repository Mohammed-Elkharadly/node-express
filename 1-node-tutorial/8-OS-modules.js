// The node:os module provides operating system-related utility methods and properties
const OS = require('os');

// info about current user
const user = OS.userInfo();
console.log(user);

// method returns the system uptime in seconds
console.log(`the system uptime is ${OS.uptime()} seconds`);

const currentOS = {
  // Returns the operating system name as returned
  //  by uname(3). For example, it returns 'Linux'
  //  on Linux, 'Darwin' on macOS, and 'Windows_NT' on Windows.
  name: OS.type(),
  // Returns the operating system version as a string.
  release: OS.release(),
  // Returns the total amount of system memory in bytes as an integer.
  totalMem: OS.totalmem(),
  // Returns the amount of free system memory in bytes as an integer.
  freeMem: OS.freemem(),
};
console.log(currentOS);
