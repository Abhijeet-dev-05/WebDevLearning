import express from 'express'
const port=1000
const app=express()
app.use(express.json())


let users=[
  {
    "id": 101,
    "name": "Abhijeet Kumar",
    "age": 22,
    "department": "Engineering",
    "designation": "Software Engineer",
    "salary": 800000,
    "isActive": true
  },
  {
    "id": 102,
    "name": "Anjali Mishra",
    "age": 24,
    "department": "HR",
    "designation": "HR Manager",
    "salary": 700000,
    "isActive": true
  },
  {
    "id": 103,
    "name": "Rohit Sharma",
    "age": 25,
    "department": "Finance",
    "designation": "Accountant",
    "salary": 600000,
    "isActive": false
  },
  {
    "id": 104,
    "name": "Priya Singh",
    "age": 23,
    "department": "Marketing",
    "designation": "Marketing Executive",
    "salary": 550000,
    "isActive": true
  },
  {
    "id": 105,
    "name": "Aman Verma",
    "age": 26,
    "department": "IT",
    "designation": "System Administrator",
    "salary": 750000,
    "isActive": false
  }
]

app.get("/user",(req,res)=>{
    res.send(users)
})

app.get("/user/:id",(req,res)=>{
    let id=req.params.id
    const showuser=users.find((user)=>user.id==id)
    if(!showuser){
        res.send('user not available')
    }
    res.send(showuser)
})

app.get('/search',(req,res)=>{
    const query=req.query
    // console.log(query)
    // res.send('Search Page')
    res.json(query)
})


// app.get("/",(req,res)=>{
//     // res.send("Home Page")
//     res.json({name:"Abhijeet",age:21})
// })

// app.post("/",(req,res)=>{
//     const body=req.body
//     console.log(body)
//     res.send('Hello World')
// })
// app.get("/about",(req,res)=>{
//     res.send("About Page")
// })
// app.get("/contact",(req,res)=>{
//     res.send("Contact Page")
// })
// app.get("/features",(req,res)=>{
//     res.send("Features Page")
// })

// app.get("/help",(req,res)=>{
//     res.send("Help Page")
// })

app.listen(port,()=>{
    console.log(`Server is running at port number ${port}`)
})
















// import http from "http"

// const server=http.createServer((req,res)=>{
//     if(req.url=='/'){
//         res.end('Welcome to the home page')
//     }
//     else if(req.url=='/about'){
//         res.end("About page")
//     }
//     else if(req.url=='/contact'){
//         res.end("Contact Page")
//     }
//     else{
//         res.end("Page not found")
//     }
// })

// server.listen(1000,()=>{
//     console.log('Server is running at port number 1000')
// })