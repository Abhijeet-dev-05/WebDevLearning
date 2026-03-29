import uploadOnCloudinary from '../config/cloudinary.js'
import generateToken from '../config/token.js'
import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'

export const signUp = async (req, res) => {
    try {
        const { firstName, lastName, userName, email, password } = req.body
        if (!firstName || !lastName || !userName || !email || !password) {
            res.status(400).json({ message: "Send all details" })
        }

        
        let profileImage=null;
        if(req.file){
            console.log("File received:", req.file.path)
            profileImage=await uploadOnCloudinary(req.file.path)
            // console.log("Profile image URL:", profileImage)
        }
        
        


        const normalizedEmail = email.trim().toLowerCase()
        const existinguser = await User.findOne({ email: normalizedEmail })
        if (existinguser) {
            return res.status(400).json({ message: "User exist already" })
        }

        const hashesdpassword = await bcrypt.hash(password, 10)
        let user = await User.create({
            firstName,
            lastName,
            userName,
            email: normalizedEmail,
            password: hashesdpassword,
            profileImage
        })

        // console.log(user)

        let token = generateToken(user._id)
        res.cookie("token", token, {
            httpOnly: true,
            sameSite: 'none',
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(201).json({
            message: "User created successfully",
            user: {
                firstName,
                lastName,
                userName,
                email: normalizedEmail,
                profileImage
            }
        })


    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: error.message || "internal server error" })
    }
}

export const login = async (req, res) => {
    try {
        let { email, password } = req.body
        const normalizedEmail = email.trim().toLowerCase()
        let existinguser = await User.findOne({ email: normalizedEmail })
        if (!existinguser) {
            return res.status(400).json({ message: "user doesn't exist" })
        }
        let match = await bcrypt.compare(password, existinguser.password)
        if (!match) {
            return res.status(400).json({ message: "Incorrect Password" })
        }

        let token = generateToken(existinguser._id)
        res.cookie("token", token, {
            httpOnly: true,
            sameSite: 'none',
            secure: false,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })


        return res.status(201).json({
            message: "Login successful",
            user: {
                firstName:existinguser.firstName,
                lastName:existinguser.lastName,
                userName:existinguser.userName,
                email: existinguser.email,
                profileImage:existinguser.profileImage
            }
        })


    } catch (error) {
        return res.status(500).json({message:error})
    }
}

export const logout=async(req,res)=>{
    try {
        res.clearCookie("token")
        return res.status(200).json({message:"Logout Sucessfully"})
    } catch (error) 
    {
        return res.status(500).json({message:error})
    }
}

export const getUserData=async(req,res)=>{
    try {
        let userId=req.userId
        if(!userId){
            return res.status(400).json({message:"User id is not found"})
        } 

        let user=await User.findById(userId)
        if(!user){
            return res.status(400).json({message:"User is not found"})
        }
        return res.status(200).json(user)

    } catch (error) {
        return res.status(500).json({message:error})
    }
}