import { env } from "../../../config/env.service.js"
import { BadRequestExeption } from "../../common/respose/error.responce.js"
import { MessageModel } from "../../database/model/message.model.js"
import { UserModel } from "../../database/model/users.model.js"





export const SendMessage = async(data, reciverId , file) =>{
    let{content , image} = data
    console.log(reciverId)

    let ExistUser = await UserModel.findById(reciverId)
    if(!ExistUser){
        return BadRequestExeption({message : "user is not found"})
    }
    let photo = ""
    if(file){
        photo = `${env.Server_url}/uploads/${file.filename}` 
    }
    console.log(photo)
    let message = await MessageModel.insertOne({reciverId , content , image: photo})
    if(!message){
        return BadRequestExeption({message :"somthing went wrong"})
    }
    return message
}


export const GetAllMessage = async(userId) =>{
    let MessageData = await MessageModel.find({reciverId : userId})
    if(MessageData.length === 0) {
        return BadRequestExeption({message:  "thier is no messages"})
    }
    return MessageData
}


export const DeleteMessage = async (userId , messageId) =>{
    let Message = await MessageModel.find({reciverId : userId})
    if(!Message){
        return BadRequestExeption({message : "user is not found"})
    }
    let DelMessage = await MessageModel.findByIdAndDelete(messageId)
    if(!DelMessage){
        return BadRequestExeption({message : "somthing went Wrong"})
    }
    return {message : " Deleted Successfully"}

}