import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        const uploadPath = path.join(__dirname, '../public')
        cb(null, uploadPath)        
    },
    filename:(req,file,cb)=>{
        // console.log(file)
        cb(null,file.originalname)
    }
})

export const upload=multer({storage})
