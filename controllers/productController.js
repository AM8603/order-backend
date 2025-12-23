const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
    const products = await Product.findAll();
    res.json(products);
};

exports.addProduct = async (req, res) => {
    const { name, sku, price, stock } = req.body;
    const product = await Product.create({ name, sku, price, stock });
    res.json(product);
};
