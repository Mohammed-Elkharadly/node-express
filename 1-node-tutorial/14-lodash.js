const _ = require('lodash');
 // lodash is a 3rd party library
 // what it does is that it provides us with a lot of utility
 // functions that we can use to make our life easier

const items = [1, [2, [3, [4]]]];
const newItems = _.flattenDeep(items); // lodash function
console.log(newItems); // [1, 2, 3, 4]

const newItems_2 = items.flat(Infinity); // native js function
console.log(newItems_2); // [1, 2, 3, 4]
console.log('hello node');
