import mongoose from "mongoose";

const connectDb=async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log('Db connected Sucessfully')
    } catch (error) {
        console.log(error)
    }
}
export default connectDb;