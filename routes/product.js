const express = require('express');
const { createProduct, getProducts, getProduct, deleteProduct, editProduct, upload } = require('../controllers/product');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// Public routes
router.get('/', getProducts);
router.get('/:id', getProduct);

// Protected routes (require authentication)
router.post('/', authMiddleware, upload.single('image'), createProduct);
router.patch('/:id', authMiddleware, upload.single('image'), editProduct);
router.delete('/:id', authMiddleware, deleteProduct);

module.exports = router;
