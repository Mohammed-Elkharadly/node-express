const express = require('express');
const app = express();
const PORT = 5000;
const { products } = require('../data');

app.get('/', (req, res) => {
  res.send('<h1>Home Page</h1><a href="/api/products">products</a>');
});

app.get('/api/products', (req, res) => {
  const newProducts = products.map((product) => {
    const { id, name, image } = product;
    return { id, name, image };
  });
  res.json(newProducts);
});

app.get('/api/products/:productID', (req, res) => {
  // console.log(req.params); // { productID: '1' }
  const { productID } = req.params;
  const singleProduct = products.find(
    (product) => product.id === Number(productID)
  );
  if (!singleProduct) {
    return res.status(404).send('Product Does Not Exist');
  }
  res.json(singleProduct);
});

app.get('/api/products/:productID/reviews/:reviewID', (req, res) => {
  console.log(req.params); // { productID: '1', reviewID: '123' }
  res.send('Hello World');
});

app.get('/api/v1/query', (req, res) => {
  // http://localhost:5000/api/v1/query?name=john&age=30&id=4
  // console.log(req.query); // { name: 'john', age: '30', id: '4' }
  // http://localhost:5000/api/v1/query?search=a&limit=2
  // { search: 'a', limit: '2' }
  const { search, limit } = req.query;
  let sortedProducts = [...products];
  if (search) {
    sortedProducts = sortedProducts.filter((product) => {
      return product.name.startsWith(search);
    });
  }
  if (limit) {
    sortedProducts = sortedProducts.slice(0, Number(limit));
  }
  if (sortedProducts.length < 1) {
    // res.status(200).send('No products matched your search');
    return res.status(200).json({ success: true, data: [] });
  }
  res.status(200).json(sortedProducts);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
