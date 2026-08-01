import jwt from "jsonwebtoken";
import { env } from "../../../../config/env.service.js";
import { get, RevokeToken } from "../../../database/redis/redis.service.js";
import { BadRequestExeption } from "../../respose/error.responce.js";

export const auth = async (req, res, next) =>{
    let {authorization} = req.headers
    let [flag , Token] = authorization.split(" ")
    let DecodedData = await jwt.decode(Token)
    let signeture = ''
    switch (DecodedData.aud[0]) {
        case 0:
            signeture = env.user_signeture    
            break;
        case 1:
            signeture = env.admin_signeture
            break;
    
        default:
        break;
    }
    //revoke token
    let decoded = jwt.verify(Token, signeture)
    let redisKey =await RevokeToken({userId : decoded.userId , token :Token })
    
    let revoketoken = await get(redisKey)
    if(revoketoken) {
        return BadRequestExeption({message : "Token Has been Revoked"})
    }

    req.user = decoded.userId
    req.token = Token
    req.decoded = DecodedData
    next()
}




export const GenerateToken =async (payrol , role) =>{
    let signeture = ''
    let RefreashSigneture = ''
    switch (role) {
        case 0:
            signeture = env.user_signeture,
            RefreashSigneture = env.user_Refresh_signeture
            break;
        case 1:
            signeture = env.admin_signeture,
            RefreashSigneture = env.admin_Refresh_signeture
            break;
        default:
            break;
    }
    // Access Token
    let AccessToken = await jwt.sign(payrol , signeture , {
        expiresIn: "30m",
        audience : [role]
    })
    // Refresh Token
    let RefreshToken = await jwt.sign(payrol , RefreashSigneture , {
        expiresIn : "1y",
        audience : [role]
    })

    return {AccessToken, RefreshToken}

}


export const GenerateAccToken = async(RefreshToken) =>{
    let [flag , token] = RefreshToken.split(" ")
    let decoded = await jwt.decode(token)

    let signeture = ''

    switch (decoded.aud[0]) {
        case 0:
            signeture = env.user_signeture
            break;
        case 1:
            signeture = env.admin_signeture
            break;
    
        default:
            break;
    }
    let accToken = jwt.sign({userId : decoded.userId} , signeture ,{
        expiresIn: "30m",
        audience : [decoded.aud[0]]
    })
    return accToken
}
