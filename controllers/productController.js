const Product = require('../models/Product');

// Add new product
const addProduct = async (req, res, next) => {
  try {
    const { 
      name, productCode, supplierName, quantityInStock, 
      unitPrice, reorderLevel, category, manufactureDate, 
      productType, status 
    } = req.body;
    
    // Check if product already exists with the same productCode
    const productExists = await Product.findOne({ productCode });
    if (productExists) {
      res.status(400);
      throw new Error('Product code already exists');
    }

    const product = await Product.create({
      name,
      productCode,
      supplierName,
      quantityInStock,
      unitPrice,
      reorderLevel,
      category,
      manufactureDate,
      productType,
      status
    });
    
    res.status(201).json(product);
  } catch (error) {
    if (error.name === 'ValidationError') {
      res.status(400);
    }
    next(error);
  }
};

// Get product by ID
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findById(id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    res.status(200).json(product);
  } catch (error) {
    if (error.kind === 'ObjectId') {
      res.status(404);
      return next(new Error('Product not found'));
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

// Search products by name
const searchProducts = async (req, res, next) => {
  try {
    const { name } = req.query;
    if (!name) {
      res.status(400);
      throw new Error('Please provide a search name query parameter');
    }

    const regex = new RegExp(name, 'i'); // case-insensitive regex
    const products = await Product.find({ name: regex });

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

// Filter products by category
const filterByCategory = async (req, res, next) => {
  try {
    const { cat } = req.query;
    if (!cat) {
      res.status(400);
      throw new Error('Please provide a cat query parameter');
    }

    // Exact match for category, or regex case-insensitive depending on preference
    // Requirements say "Filter by category?cat=xyz"
    const regex = new RegExp(cat, 'i');
    const products = await Product.find({ category: regex });

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  filterByCategory
};
