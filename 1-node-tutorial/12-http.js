
const http = require('http');
const PORT = 5000
const server = http.createServer((request, response) => {
  if (request.url === '/') {
    response.end('Home Page'); // end the response
    return; //return for => No response sent yet, just exits
  }
  if (request.url === '/about') {
    // blocking code !!!
    for (let i = 0; i < 1; i++) {
      for (let j = 0; j < 10; j++) {
        console.log(` i: ${i}, j: ${j}`);
      }
    }
    return; // return for => No response sent yet, just exits
  }
  response.end('404 Not Found');
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// or we can use else if

// const http = require('http');

// const server = http.createServer((request, response) => {
//   if (request.url === '/') {
//     response.end('Home Page');
//   } else if (request.url === '/about') {
//     response.end('About Page');
//   } else {
//     response.end('404 Not Found');
//   }
// });

// server.listen(5000, () => {
//   console.log('Server running on port 5000');
// });
