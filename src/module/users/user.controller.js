import { Router } from "express";
import { DelUser, GetUserByUN, GetUserID, UpdateUser } from "./user.service.js";
import { auth } from "../../common/middleware/auth/auth.js";
import { SuccessRespose } from "../../common/respose/success.responce.js";
import { Upload } from "../../common/middleware/multer.js";

const router = Router()


router.get("/user-id" ,auth ,async(req,res) =>{
    let data = await GetUserID(req.user)
    SuccessRespose({res , message : "Done" , data})
})

    router.put("/Update-User" , Upload().single("photo"), auth ,async (req ,res) =>{
        let data = await UpdateUser(req.body , req.user , req.file)
        SuccessRespose({res , message : "User Updated" , data})
    })


router.delete("/del-user" , auth , async(req , res) =>{
    let data = await DelUser(req.user)
    SuccessRespose({res , message : "User Deleted" , data})
})


router.get("get-user-by-UName/:uniqueAccName" ,async (req , res) =>{
    let data = await GetUserByUN(req.params)
    SuccessResponse({res,message : "User data" , data})
})




export default router