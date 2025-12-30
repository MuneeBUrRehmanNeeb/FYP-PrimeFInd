import express from 'express'
const router = express.Router();

import {getHomePageProducts,getProductsByCategory,searchProducts} from '../controllers/product.controller.js'

router.get('/home',getHomePageProducts);
router.get('/:category',getProductsByCategory)
router.get("/search/:query",searchProducts)
export default router;
