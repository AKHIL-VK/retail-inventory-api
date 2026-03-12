const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true
  },
  productCode: {
    type: String,
    required: [true, 'Please provide a product code'],
    unique: true,
    trim: true
  },
  supplierName: {
    type: String,
    required: [true, 'Please provide a supplier name']
  },
  quantityInStock: {
    type: Number,
    required: [true, 'Please provide product quantity in stock'],
    min: [0, 'Quantity cannot be negative'],
    default: 0
  },
  unitPrice: {
    type: Number,
    required: [true, 'Please provide a unit price'],
    min: [0.01, 'Unit price must be a positive value']
  },
  reorderLevel: {
    type: Number,
    required: [true, 'Please provide a reorder level'],
    min: [1, 'Reorder level must be greater than 0']
  },
  category: {
    type: String,
    required: [true, 'Please provide a product category']
  },
  manufactureDate: {
    type: Date
  },
  productType: {
    type: String,
    enum: ['Perishable', 'Non-Perishable']
  },
  status: {
    type: String,
    enum: ['Available', 'Out of Stock'],
    default: 'Available'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
