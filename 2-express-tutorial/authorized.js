const authorized = (req, res, next) => {
  const { user } = req.query;
  // Check if the user is authorized
  if (user === 'john') {
    req.user = { name: 'john', id: 3 };
    next();
  } else {
    res.status(403).send('Unauthorized');
  }
};

module.exports = authorized;
// The authorized function is a middleware function
//  that checks if the user is authorized.