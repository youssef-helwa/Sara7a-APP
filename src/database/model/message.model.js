import mongoose, { Types } from "mongoose";


const MessageSchema = new mongoose.Schema({
    content :{
        type : String,
        require:true
    },
    image :{
        type : String
    },
    reciverId :{
        type : mongoose.Schema.Types.ObjectId,
        require:true
    },
})




export const MessageModel = mongoose.model("message" , MessageSchema)