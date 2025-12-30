import express from 'express'
const router = express.Router();
import { verifyingToken } from '../middlewares/authentication.js';
import upload from '../utils/multer.js'
import { deleteImageController, replaceImageController, } from '../controllers/user.controller.js';
import {Signup,verify,login,getUserById,updateUser,resetRequestHandler,verifyEmailForForgotPassword,updatePassword,getProfileImageController} from '../controllers/user.controller.js'
router.post('/auth/signup',Signup);
router.post('/auth/verify',verify);
router.post('/auth/login',login);
router.get('/getUser/:id',getUserById);
router.post('/replaceImage',verifyingToken(), upload.single('image'), replaceImageController);
router.post('/deleteProfile',verifyingToken(),deleteImageController);
router.post('/updateUser/:userId',updateUser);
router.post('/requestReset',resetRequestHandler);
router.post('/verifyForForgotPassword',verifyEmailForForgotPassword);
router.post('/changePassword',updatePassword);
router.get('/getProfileImage',verifyingToken(),getProfileImageController);
export default router;