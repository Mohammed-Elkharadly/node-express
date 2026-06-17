const http = require('http');
const { readFileSync } = require('fs');

// get all files
const homePage = readFileSync('./navbar/index.html');
const homeStyle = readFileSync('./navbar/style.css');
const homeLogic = readFileSync('./navbar/index.js');

const server = http.createServer((req, res) => {
  // console.log(req.method);// GET
  // console.log(req.url); // / or /about or /contact

  // home page
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(homePage);
    res.end();
    // about page
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write('<h1 style="color: red; text-align: center">About page</h1>');
    res.end();
    // styles
  } else if (req.url === '/style.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.write(homeStyle);
    res.end();
    // logic
  } else if (req.url === '/index.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.write(homeLogic);
    res.end();
    // not found
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.write('<h1 style="color: red; text-align: center">Page not found</h1>');
    res.end;
  }
});

server.listen(5000);
