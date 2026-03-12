const express = require('express');
const router = express.Router();

const {
  addProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
  searchProducts
} = require('../controllers/productController');

// Make sure search route comes before /:id route to not confuse 'search' with an ID
router.route('/search').get(searchProducts);

router.route('/').get(getAllProducts).post(addProduct);
router.route('/:id').put(updateProduct).delete(deleteProduct);

module.exports = router;
