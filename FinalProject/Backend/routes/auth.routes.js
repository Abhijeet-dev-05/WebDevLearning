import express, { Router } from 'express'
import { getUserData, login, logout, signUp } from '../controllers/auth.controller.js'
import { upload } from '../middlewares/multer.js'
import { checkAuth } from '../middlewares/chechAuth.js'

const authRouter=express(Router())

authRouter.post('/signup',upload.single('profileImage'),signUp)
authRouter.post('/login',login)
authRouter.get('/logout',logout)
authRouter.get('/getuserdata',checkAuth,getUserData)

export default authRouter