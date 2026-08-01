import mongoose from "mongoose";


const UserSChema = new mongoose.Schema({
    name : {
        type:String,
        required:true
    },
    email : {
        type:String,
        required:true,
        unique:true
    },
    password : {
        type:String,
        require:function(){
            return this.provider == 'system'
        }
    },
    phone : {
        type:String,
    },
    coverImage : {
        type:String
    },
    profilePicture : {
        type:String,
        
    },
    uniqueAccName : {
        type:String,
        require:function(){
            return this.provider == 'system'
        },
        unique:true
    },
    role : {
        type:Number,
        default:0
    },
    isActive: {
        type : Boolean,
        default : false
    },
    provider : {
        type:String,
        enum: ["system" , "gmail"] ,
        default : "system"
    }
},{
    timestamps : true
})


export const UserModel = mongoose.model("users" , UserSChema)