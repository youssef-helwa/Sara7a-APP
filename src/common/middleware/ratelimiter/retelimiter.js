import {rateLimit} from "express-rate-limit"
import { expire, incr, set } from "../../../database/redis/redis.service.js"


export const Ratelimit =async (req, res ,next) =>{

    let ip = req.ip
    
    let key = `rate::${ip}`

    let requests = await incr(key)

    if(requests === 1){
        await expire({key , ttl : 30})
    }

    if(requests > 3){
        return res.status(429).json({
            message : " Too many Requests"
        })
    }
    next()
}