import mongoose from "mongoose";
import { env } from "../../../config/env.service.js";



export const connectionDB = async ()=>{

    await mongoose.connect(env.DB_URL).then(() =>{
        console.log("DB Connected💾")
    }).catch((err) =>{
        console.log("DataBase connection Error" , err)
    })
}