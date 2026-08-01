import { env } from '../../../config/env.service.js'
import { compareHash, GeneratHash } from '../../common/middleware/security/encryption.js'
import { BadRequestExeption, ConflictExeption, NotFoundExeption } from '../../common/respose/error.responce.js'
import {UserModel} from '../../database/model/users.model.js'



export const GetUserID = async (userId) =>{
    let Userdata = await UserModel.findById(userId)
    if(!Userdata){
        return {message : " thier is no user found"}
    }
    return Userdata
}


    export const UpdateUser = async(data , userId , file)=>{
        let {name , password , newpassword , uniqueAccName , profilePicture} = data || {}
        let userData = await UserModel.findById(userId)
        if(!userData){
            return NotFoundExeption({message : "their is no user"})
        }
        let NewData = {}
        if(password || newpassword){
            if(!newpassword){
                return BadRequestExeption({message : " you should write new password"})
            }
            if(!password){
                return BadRequestExeption({message : " you should write old     password"})
            }
            if(password == newpassword){
                return BadRequestExeption({message : "please enter new password"})
            }
            let comparePss = await compareHash(password , userData.password)
            if(!comparePss){
                return NotFoundExeption({message : "the password incorrect"})
            }
            NewData.password = await GeneratHash(newpassword) 
        }

        if(file){
            NewData.profilePicture = `${env.Server_url}/uploads/${file.filename}`
        }
        console.log(NewData.profilePicture)

        let existuniqueAccName = await UserModel.findOne({uniqueAccName})
        if(existuniqueAccName){
            return ConflictExeption({message : "unique Acc Name is already exist"})
        }

        if(name) NewData.name = name
        if(profilePicture) NewData.profilePicture = profilePicture
        if(uniqueAccName) NewData.uniqueAccName = uniqueAccName

        let UpdatedData = await UserModel.findByIdAndUpdate(userId , NewData ,{ returnDocument: "after" } )

        return  UpdatedData
    }



    export const DelUser =async (userId) =>{
    let user = await UserModel.findByIdAndDelete(userId)
    if(!user){
        return NotFoundExeption({message : "their is no user found"})
    }
    return user
    }


    export const GetUserByUN = async(uniqueAccName) =>{
    let userData = await UserModel.findOne({uniqueAccName})
    if(!userData){
        return BadRequest({message:  "User Not Found"})
    }
    return userData
}