import express from 'express'
import cors from 'cors'

const app=express()
const port=1000
// app.use(cors())//Third party middleware
app.use(cors({
    "origin":"http://localhost:5173"
}))
app.use(express.json())//Built-in middleware


// //Third party middleware:>>
// let password='abhi123'
// app.use((req,res,next)=>{
//     if(req.body.pass!=password){
//         res.status(400).send('Password is incorrect')
//     }
//     next()
// })


app.get('/',(req,res)=>{
    console.log(req.headers)
    res.set('x-username','Abhijeet')
    res.removeHeader('x-powered-by')
    res.json({name:"Abhijeet",age:21})
})

// app.post('/',(req,res)=>{
//     const body=req.body
//     console.log(body)
//     res.status(200).send("Saved Sucessfully")
// })


app.listen(port,()=>{
    console.log(`Server is running at port no. ${port}`)
})