import { createClient } from "redis";
import { env } from "../../../config/env.service.js";
import { connect } from "mongoose";
import { error } from "console";


export const Client = createClient({
    url:env.redis_url
})

export const RedisConnection = async() =>{
    try {
        Client.on("error" , function(err){
        throw err
    })
    await Client.connect()
    console.log("redis connected👍")
    } catch (error) {
        console.log("somthing went worng i redis connection" , error)
    }
}