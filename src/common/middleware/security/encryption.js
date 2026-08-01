import bcrypt from "bcrypt"
import { BadRequestExeption } from "../../respose/error.responce.js"
import { env } from "../../../../config/env.service.js"


export const GeneratHash = async(plaintext) =>{
    try {
        let hash = await bcrypt.hash(plaintext , +env.hash)
        return hash
    } catch (error) {
        BadRequestExeption({message:"cannot Hashed" , error})
    }
}


export const compareHash = async(plaintext , cypherText)=>{
    let compare = await bcrypt.compare(plaintext ,cypherText)
    return compare 
}