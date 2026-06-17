const express = require('express');
const app = express();
const PORT = 5000;

// app.get - GET is used to request data from a specified resource.
app.get('/', (req, res) => {
  res.status(200).send('Home Page');
});


app.get('/about', (req, res) => {
  res.status(200).send('About Page');
});

// app.all - This method is like the standard app.METHOD() methods, except it matches all HTTP methods (verbs).
app.all('*', (req, res) => {
  res.status(404).send('<h1>Resource not found</h1>');
})

// app.post - POST is used to send data to a server to create/update a resource.
// app.put - PUT is used to send data to a server to create/update a resource.
// app.delete - DELETE is used to delete a resource from the server.
// app.use - Mounts the specified middleware function or functions at the specified path.
// app.listen - Binds and listens for connections on the specified host and port.
app.listen(PORT, () => {
  console.log('Server is running on http://localhost:5000');
});
