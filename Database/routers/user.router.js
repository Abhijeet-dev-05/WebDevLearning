import express, { Router } from 'express'
import {created, deletebyid, home, read, readbyusername, updatebyid} from '../controllers/user.controller.js'

const userRouter=express(Router())


userRouter.get('/',home)
userRouter.post('/create',created)
userRouter.get('/read',read)
userRouter.get('/read/:userName',readbyusername)
userRouter.put('/update/:id',updatebyid)
userRouter.delete("/delete/:id",deletebyid)

export default userRouter;