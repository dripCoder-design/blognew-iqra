import express from 'express';
import { adminLogin, approveCommentById, deleteCommentById, getAllBlogsAdmin, getAllCommentsAdmin, getDashboard } from '../controllers/adminController.js';
import auth from '../middleware/auth.js';

const adminRouter = express.Router();

adminRouter.post('/login',adminLogin)
adminRouter.get('/dashboard',auth,getDashboard)
adminRouter.get('/blogs',auth,getAllBlogsAdmin)
adminRouter.get('/comments',auth,getAllCommentsAdmin)
adminRouter.post('/delete-comment',auth,deleteCommentById )
adminRouter.post('/approve-comment',auth,approveCommentById)


export default adminRouter;