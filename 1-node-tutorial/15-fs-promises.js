// file system promises
const { readFile, writeFile } = require('fs').promises;
// const util = require('util');
// const readFilePromise = util.promisify(readFile);
// const writeFilePromise = util.promisify(writeFile);

const start = async () => {
  try {
    const first = await readFile('./content/first.txt', 'utf8');
    const second = await readFile('./content/subfolder/test.txt', 'utf8');
    await writeFile(
      './content/results.txt',
      `this is from write file promise : ${first} | ${second}`
    );
    console.log(first);
    console.log(second);
  } catch (error) {
    console.log(error);
  }
};
start();

// const start = async () => {
//   try {
//     const first = await readFilePromise('./content/first.txt', 'utf8');
//     const second = await readFilePromise(
//       './content/subfolder/test.txt',
//       'utf8'
//     );
//     await writeFilePromise(
//       './content/results.txt',
//       `this is from write file promise : ${first} | ${second}`
//     );
//     console.log(first);
//     console.log(second);
//   } catch (error) {
//     console.log(error);
//   }
// };
// start();

// const getText = (path) => {
//   return new Promise((resolve, reject) => {
//     readFile(path, 'utf8', (error, data) => {
//       if (error) {
//         reject(error);
//       } else {
//         resolve(data);
//       }
//     });
//   });
// };

// getText('./content/first.txt')
//   .then((result) => console.log(result))
//   .catch((err) => console.error(err));
