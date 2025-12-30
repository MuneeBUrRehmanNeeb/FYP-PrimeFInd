import express from 'express'
const router = express.Router();

import {addCart,deleteCart,getCartsByUser,getNumberOfCartsByUser} from '../controllers/cart.controller.js'
router.post('/add',addCart);
router.post('/delete/:id',deleteCart);
router.get('/carts',getCartsByUser);
router.get('/numberOfCarts',getNumberOfCartsByUser)
export default router;