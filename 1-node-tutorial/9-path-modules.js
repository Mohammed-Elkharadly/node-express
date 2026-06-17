// The node:path module provides utilities for working with file and directory paths.
const path = require('path');
// Provides the platform-specific path segment separator:
//( \ ) on Windows
// 'foo\\bar\\baz'.split(path.sep);
// Returns: ['foo', 'bar', 'baz'] 

//( / ) on POSIX
// 'foo/bar/baz'.split(path.sep);
// Returns: ['foo', 'bar', 'baz'] 
console.log(path.sep);

// Join all arguments together and normalize the resulting path.
const filepath = path.join('/content', 'subfolder', 'test.txt');
console.log(filepath); // output: \content\subfolder\test.txt

// Return the last portion of a path.
//  Similar to the Unix basename command.
//  Often used to extract the file name from a fully qualified path.
const base = path.basename(filepath);
console.log(base); // output: test.txt

// The path.resolve() method resolves a sequence of paths or path segments into an absolute path.
const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt');
console.log(absolute); // output: D:\node&express\1-node-tutorial\content\subfolder\test.txt

