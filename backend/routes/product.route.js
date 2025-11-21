import express from 'express';
import { getProducts, createProduct, deleteProduct, putProduct } from '../controllers/product.controller.js';

const router = express.Router();

// Routes
// Get all products
router.get('/', getProducts);

// Create a new product
router.post('/', createProduct);

// Delete a product by ID
router.delete('/:id', deleteProduct);

// Update a product by ID
router.put('/:id', putProduct);

export default router;