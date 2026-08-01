import multer from "multer";


export const Upload  =(file) =>{
    try {
        let storage = multer.diskStorage({
        destination : function(req , file ,cb){
            cb(null , "./uploads")
        },
        filename:function(req , file , cb){
            let uniquesuffiex = Date.now() + '-' + Math.round(Math.random() * 1e9)
            cb(null , uniquesuffiex + file.originalname)
        }
    })
    let upload = multer({storage})
    return upload
    } catch (error) {
        console.log("thier is somthing error in multer" , error)
        
    }
}