import { UserModel } from "../../database/model/users.model.js"
import{BadRequestExeption, ConflictExeption, NotFoundExeption, UnAthorizeExption} from "../../common/respose/error.responce.js"
import { compareHash, GeneratHash } from "../../common/middleware/security/encryption.js"
import { GenerateAccToken, GenerateToken } from "../../common/middleware/auth/auth.js"
import { SendEmail } from "../../common/util/SentMail.js"
import { get, RevokeToken, set } from "../../database/redis/redis.service.js"
import { OAuth2Client } from "google-auth-library"





export const signup = async(data) =>{
    if(!data) return BadRequestExeption({message : "Please Enter Your Data"}) 
    let {name , email , password , phone , uniqueAccName} = data

    let existEmail = await UserModel.findOne({email})
    if(existEmail) {
        return ConflictExeption({message : " User Already Exist"})
    }
    let ExistuniqueAccName = await UserModel.findOne({uniqueAccName})
    if(ExistuniqueAccName) {
        return ConflictExeption({message : " Unique Access Name Already Exist"})
    }

    let HashedPass = await GeneratHash(password)
    if(!HashedPass){
        return BadRequestExeption({message : "Password cannot be hashed"})
    }
    let userData = await UserModel.insertOne({name , email , password : HashedPass , phone , uniqueAccName })
    if(!userData){
        return BadRequestExeption({message : "User Cann't Added"})
    }
    
    let otp = await Math.floor(100000 + Math.random() * 900000)
    let hashotp = await GeneratHash(otp.toString())
    await set({
        key: `otp::${userData._id}`,
        value : hashotp,
        ttl : 60
    })

    await SendEmail({
        to : email,
        subject: "verfiy Account",
        html : `<h1> verify/${uniqueAccName}"> verfiy your account , your otp is ${otp}</h1>`
    })

    return userData
}


export const login = async(data) =>{
    let {email , password} = data
    let user = await UserModel.findOne({email})
    if(!user){
        return NotFoundExeption({message : "Their is no user"})
    }
    let validatePass = await compareHash(password , user.password)
    if(!validatePass){
        return BadRequestExeption({message : "password is inncorect"})
    }
    let {AccessToken , RefreshToken} = await GenerateToken({userId : user._id } , user.role)
    return {user, AccessToken , RefreshToken}
}

export const GetUserID =async (userId) =>{
    let user = await UserModel.findOne(userId)
    return "sone"
}


export const GetAccessToken = async(authorization) =>{
    let accessToken = await GenerateAccToken(authorization)
    if(!accessToken){
        return BadRequestExeption({message : "Can not get access Token"})
    }
    return accessToken
}

export const verfiyAccount =async (data) =>{
    let {email , otp} = data
    let user = await UserModel.findOne({email})
    if(!user){
        return NotFoundExeption({message : "their is no user Found"})
    }
    if(user.isActive == true){
        return ConflictExeption({message : "User Already Active"})
    }
    let hashedotp = await get(`otp::${user._id}`)
    let MatchOtp = await compareHash(otp , hashedotp) 
    if(!MatchOtp){
        return BadRequestExeption({message : " invalid OTP"})
    }
    user.isActive =true
    await user.save()
    return {message : "OK!"}
}



export const SignupGmail =async (data) =>{
    // 215138358493-llqp2k47nh5jij6174jd4s6nm9laq7uc.apps.googleusercontent.com
    try {
        let Client = new OAuth2Client()
    let ticket = await Client.verifyIdToken({
        idToken: data.idToken,
        audience: "215138358493-llqp2k47nh5jij6174jd4s6nm9laq7uc.apps.googleusercontent.com"
    })
    const payload = await ticket.getPayload()
    console.log(payload)

    if(!payload){
        return BadRequestExeption({message : "please try again"})
    }
    let {email , name } = payload
    let existEmail = await UserModel.findOne({email})
    if(existEmail){
        return ConflictExeption({message : "Email already exist" })
    }
    let userData = await UserModel.insertOne({email , name , provider : "gmail" , isActive : payload.email_verified})
    return userData
    } catch (error) {
        console.log("error in Gmail signup" , error)
    }
}


export const logout = async(req) =>{
    let redisKey =await RevokeToken({userId : req.user , token :req.token})
    
    let revokeToken = await set({
        key : redisKey,
        value:1,
        ttl : req.decoded.iat + 30*60
    })
    return{message : "user loggedOut successfully"}
}