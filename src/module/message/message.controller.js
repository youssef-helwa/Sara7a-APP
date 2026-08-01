import Router  from "express";
import { DeleteMessage, GetAllMessage, SendMessage } from "./message.service.js";
import { SuccessRespose } from "../../common/respose/success.responce.js";
import { auth } from "../../common/middleware/auth/auth.js";
import { Upload } from "../../common/middleware/multer.js";


const router = Router()

router.post('/send-message/:reseverId', Upload().single("photo")  ,async (req , res) =>{
    let data = await SendMessage(req.body , req.params.reseverId , req.file)
    SuccessRespose({res , message:"message send Successfully" , data})
})


router.get('/Get-All-Message',auth  ,async (req , res) =>{
    console.log(req.user)
    let data = await GetAllMessage(req.user)
    SuccessRespose({res , message:"message send Successfully" , data})
})


router.delete("/delete-Message/:messageId" , auth , async (req , res) =>{
    let data = await DeleteMessage(req.user ,req.params.messageId )
    SuccessRespose({res , message:"message deleted Successfully" , data})
})



export default router

