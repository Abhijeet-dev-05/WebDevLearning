import User from "../models/user.model.js"

export const home=(req,res)=>{
    res.send('Home Page')
}

export const created=async(req,res)=>{
    try {
        let{name,age,email,userName}=req.body
        await User.create({
            name, 
            age,
            email,
            userName
        })
        res.status(201).send("User created sucessfully")
    } catch (error) {
        res.status(400).send(error)
    }
}


export const read=async (req,res)=>{
    try {
        const users=await User.find({age:{$gt:22}})
        res.status(200).send(users)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const readbyusername=async (req,res)=>{
    try {
        const user=await User.findOne({userName:req.params.userName})
        res.status(200).send(user)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const updatebyid=async (req,res)=>{
    try {
        let id=req.params.id
        let {name}=req.body
        let user=await User.findByIdAndUpdate(id,{name:name},{new:true})
        return res.status(201).json(user)
    } catch (error) {
        return res.status(500).send(error)
    }
}

export const deletebyid=async(req,res)=>{
    try {
        let id=req.params.id
        await User.findByIdAndDelete(id)
        res.status(200).send("Deleted Sucessfully")
    } catch (error) {
        res.status(500).send(error)
    }
}