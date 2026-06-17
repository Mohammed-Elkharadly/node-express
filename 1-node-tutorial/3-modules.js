// - Goals       - No Window !!!!

// __dirname     - path to current directory.
// __filename    - file name.
// require        - functions created in other files
// or functions to use modules (CommonJS).
// module         - info about current module (file)
// process        - info about env where the program is being executed.

// console.log(__dirname);
// console.log(__filename);
// console.log(require);
// console.log(module);
// console.log(process);

//_________________________________________________________

// CommonJS, every file is module (by default)
// Modules - Encapsulated Code (Only share helper functions with other proggrams)

const names = require('./4-names');
const sayHi = require('./5-utils');
const data = require('./6-alternatives-flavor');
require('./7-mind-grenade');

console.log(data);
sayHi('susan');
sayHi(names.john);
sayHi(names.peter);
