import Joi from "joi";
import { BadRequestExeption } from "../respose/error.responce.js";




export const validate = (Schema) =>{
    return (req , res , next) =>{
        let {value , error} = Schema.validate(req.body , {abortEarly : false})
        if(error){
            return BadRequestExeption({message :"validation Error" , extra : error.details})
        }
        next()
    }
}