const Customer = require('./Customer');
const Product = require('./Product');
const Order = require('./Order');

Customer.hasMany(Order);
Order.belongsTo(Customer);

Product.hasMany(Order);
Order.belongsTo(Product);

module.exports = { Customer, Product, Order };
