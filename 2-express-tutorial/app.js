const express = require('express');
const app = express();
const people = require('./routes/people');
const auth = require('./routes/auth');
const PORT = 5000;

// static assets
app.use(express.static('./methods-public'));
// parse form data from string/text to object
app.use(express.urlencoded({ extended: false }));
// parse json data from string/text to object
app.use(express.json());
// use router 
app.use('/api/people', people)
// use router for login
app.use('/login', auth);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
