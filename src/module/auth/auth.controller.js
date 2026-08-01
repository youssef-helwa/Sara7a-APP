import Router from "express"
import { GetAccessToken, GetUserID, login, logout, signup, SignupGmail, verfiyAccount } from "./auth.service.js"
import {SuccessRespose} from "../../common/respose/success.responce.js"
import { validate } from "../../common/middleware/validation.js"
import { LoginSchema, signupSchema } from "./auth.validation.js"
import { auth } from "../../common/middleware/auth/auth.js"


const router = Router()


router.post("/signup" ,validate(signupSchema) ,async (req ,res)=>{
    let data = await signup(req.body)
    SuccessRespose({res , message:"User SignUp successfully" , data})

})
router.post("/login" ,validate(LoginSchema), async (req ,res) =>{
    let data = await login(req.body)
    SuccessRespose({res ,message : "login Successfully" , data})
})

router.get("/user" , auth ,async (req , res)=>{
    let data = await GetUserID(req.body)
})

router.get("/Get-Acc-Token" , async(req , res) =>{
    let data = await GetAccessToken(req.headers.authorization)
    SuccessRespose({res, message : "Get New Access Token" , data})
})

router.get('/verfiy' ,async (req , res) =>{
    let data = await verfiyAccount(req.body)
    SuccessRespose({res, message : "user verified" , data})
})

router.post('/signup/gmail' ,async (req , res) =>{
    console.log(req.body)
    let data = await SignupGmail(req.body)
    SuccessRespose({res, message : "User SignUp successfully by its Gmail" , data})
})


router.post('/logout' ,auth, async(req , res) =>{
    console.log(req.ip , "from hear")
    
    let data = await logout(req)
    SuccessRespose({res, message : "logout successfully" , data})
})

export default router