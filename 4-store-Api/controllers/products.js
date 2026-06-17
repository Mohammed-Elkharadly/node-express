const Products = require('../models/product');

const getAllProductsStatic = async (req, res) => {
  const products = await Products.find({
    price: { $gt: 30, $lt: 50 },
  })
    .sort('name')
    .select('name price'); // select only name and price fields
  res.status(200).json({ products, nbHits: products.length });
};

const getAllProducts = async (req, res) => {
  // destructure the query to be used in the query object
  const { featured, company, name, sort, fields, numericFilter } = req.query;

  // create an object to hold the query
  // parameters to be passed to the model
  const queryObject = {};

  if (featured) {
    queryObject.featured = featured === 'true' ? true : false;
  }

  if (company) {
    queryObject.company = company;
  }
  if (name) {
    queryObject.name = { $regex: name, $options: 'i' };
  }

  // Handle numeric filters from query string (e.g. price>40,rating>=4)
  if (numericFilter) {
    // Map string operators to MongoDB operators
    const operatorMap = {
      '>': '$gt',
      '>=': '$gte',
      '=': '$eq',
      '<': '$lt',
      '<=': '$lte',
    };
    // Regular expression to match operators in the filter string
    const regEx = /\b(<|>|>=|=|<|<=)\b/g;
    // Replace operators in the filter string with -MongoOperator- (e.g. price-$gt-40)
    let filters = numericFilter.replace(
      regEx,
      (match) => `-${operatorMap[match]}-`
    );
    // Define which fields are allowed for numeric filtering
    const options = ['price', 'rating'];
    // Split filters by comma and process each filter
    filters = filters.split(',').forEach((item) => {
      // Split each filter into field, operator, and value
      const [field, operator, value] = item.split('-');
      // Only add filter if field is allowed
      if (options.includes(field)) {
        queryObject[field] = { [operator]: Number(value) };
      }
    });
  }

  let result = Products.find(queryObject);
  // chain sort method to the query
  if (sort) {
    const sortList = sort.split(',').join(' ');
    result = result.sort(sortList);
  } else {
    result = result.sort('createdAt');
  }
  // chain select method to the query
  if (fields) {
    const fieldList = fields.split(',').join(' ');
    result = result.select(fieldList);
  }

  // chain limit and skip methods to the query
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  // skip the first page - 1 * limit
  // for example if page = 2 and limit = 10
  // skip = (2 - 1) * 10 = 10
  // so the first 10 documents will be skipped
  // and the next 10 documents will be returned
  // if page = 3 and limit = 10
  // skip = (3 - 1) * 10 = 20
  // so the first 20 documents will be skipped
  // and the next 10 documents will be returned
  // and so on
  const skip = (page - 1) * limit;
  result = result.skip(skip).limit(limit);

  const products = await result;
  res.status(200).json({ products, nbHits: products.length });
};

module.exports = { getAllProducts, getAllProductsStatic };
