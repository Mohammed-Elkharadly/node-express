const express = require('express');
const app = express();
const path = require('path');
const PORT = 5000;

// setup static and middleware
// static asset - This is a built-in middleware function in Express.
//  It serves static files and is based on serve-static
app.use(express.static('./navbar'));

app.get('/', (req, res) => {
  res.sendFile(path.resolve(__dirname, './navbar/index.html'));
});

app.all('*', (req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:5000...');
});
