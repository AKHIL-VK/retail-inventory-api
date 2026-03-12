const express = require('express');
const router = express.Router();

const {
  addProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  filterByCategory
} = require('../controllers/productController');

router.route('/search').get(searchProducts);
router.route('/category').get(filterByCategory);

router.route('/').get(getAllProducts).post(addProduct);
router.route('/:id').get(getProductById).put(updateProduct).delete(deleteProduct);

module.exports = router;
