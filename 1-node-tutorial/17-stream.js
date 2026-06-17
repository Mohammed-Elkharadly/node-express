// const { writeFileSync, createReadStream } = require('fs');
// import { createReadStream } from 'node:fs';
import fs from 'node:fs';
import http from 'node:http';
// for (let i = 0; i < 100; i++) {
//   writeFileSync('./content/big.txt', `hello world ${i}\n`, { flag: 'a' }); // flag: 'a' means append to the file
// }

// createReadStream is a readable stream - it reads the file in chunks
// const stream = createReadStream('./content/big.txt', 'utf-8');
// stream.on('data', (result) => {
//   console.log(result);
// });

// default 64kb
// last buffer - remainder
// highWaterMark - control size

// const streamOne = createReadStream('./content/big.txt', { highWaterMark: 9000 });
// const streamOne = createReadStream('./content/big.txt', { encoding: 'utf-8' });
// const streamOne = createReadStream('./content/big.txt', { highWaterMark: 9000, encoding: 'utf-8' });

// const streamTwo = createReadStream('./content/big.txt', {
//   highWaterMark: 9000,
//   encoding: 'utf-8',
// });
// streamTwo.on('data', (result) => {
//   console.log(result);
// });

// streamTwo.on('error', (err) => {
//   console.log(err);
// });

http
  .createServer(function (req, res) {
    const fileStream = fs.createReadStream('./content/big.txt', 'utf-8');
    fileStream.on('open', () => {
      // The 'pipe' event is emitted when the stream.pipe()
      //  method is called on a readable stream, adding this writable to its set of destinations.
      fileStream.pipe(res);
    });
    fileStream.on('error', (err) => {
      res.end(err);
    });
  })
  .listen(5000);
