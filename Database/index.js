import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import connectDb from './config/db.js'
import userRouter from './routers/user.router.js'
const app=express()
const port=process.env.PORT || 5000
app.use(express.json())              


app.use("/api",userRouter)


app.listen(port,()=>{
    connectDb()
    console.log(`Server running at port number ${port}`)
})