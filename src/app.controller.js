import express from "express"
import {env} from "../config/env.service.js"
import { connectionDB } from "./database/mongoDB/connection.js"
import UserRouter from './module/users/user.controller.js'
import AuthRouter from './module/auth/auth.controller.js'
import MessageRouter from "./module/message/message.controller.js"
import { GlobalError } from "./common/respose/error.responce.js"
import path from "path"
import { fileURLToPath } from "url"
import { RedisConnection } from "./database/redis/redisConnection.js"
import { set } from "./database/redis/redis.service.js"
import cors from "cors"
import { Ratelimit } from "./common/middleware/ratelimiter/retelimiter.js"

export const bootstarp = async() =>{
    // express
    const app = express()
    app.use(express.json())
    // DataBase connection
    app.use(cors({
        origin : "*"
    }))
    await connectionDB()
    await RedisConnection()

    await set({key: "name" , value : "youssef" , ttl : 60 })
    app.use(Ratelimit)

    app.use("/user", UserRouter)
    app.use("/auth", AuthRouter)
    app.use("/message", MessageRouter)

    // To access the photo from my local storge by URL
    const __filename = fileURLToPath(import.meta.url)
    const __dirname = path.dirname(__filename)
    app.use('/uploads' , express.static(path.join(__dirname , '../uploads')))


    app.get("/check" , (req, res) =>{
        res.json({message : "healthy"})
    })

    app.use("*dummy"  , (req , res) =>{
        res.status(404).json({message : "URL IS Wrong"})
    })

    app.use(GlobalError)

    app.listen(env.port , () =>{
        console.log("the server is running👌")
    })
}



