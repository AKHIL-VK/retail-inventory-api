const Product = require('../models/Product');

// Add new product
const addProduct = async (req, res, next) => {
  try {
    const { name, description, price, quantity, category } = req.body;
    
    // Check if product already exists with the same name
    const productExists = await Product.findOne({ name });
    if (productExists) {
      res.status(400);
      throw new Error('Product already exists');
    }

    const product = await Product.create({
      name,
      description,
      price,
      quantity,
      category
    });
    
    res.status(201).json(product);
  } catch (error) {
    if (error.name === 'ValidationError') {
      res.status(400);
    }
    next(error);
  }
};

// View all products
const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

// Update product details
const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    let product = await Product.findById(id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    product = await Product.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json(product);
  } catch (error) {
    if (error.kind === 'ObjectId') {
      res.status(404);
      return next(new Error('Product not found'));
    }
    next(error);
  }
};

// Delete product
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findById(id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    await Product.findByIdAndDelete(id);

    res.status(200).json({ message: 'Product removed' });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      res.status(404);
      return next(new Error('Product not found'));
    }
    next(error);
  }
};

// Search products by name or category
const searchProducts = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      res.status(400);
      throw new Error('Please provide a search query');
    }

    const regex = new RegExp(q, 'i'); // case-insensitive regex
    const products = await Product.find({
      $or: [
        { name: regex },
        { category: regex }
      ]
    });

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
  searchProducts
};
