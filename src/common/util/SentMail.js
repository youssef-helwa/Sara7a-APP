import nodemailer from "nodemailer"
import { env } from "../../../config/env.service.js"


export const Transport = nodemailer.createTransport({
    service : "gmail",
    auth : {
        user : env.email_app_account,
        pass : env.email_app_password
    }
})




export const SendEmail =async ({to , subject , html})=>{
    const info = await Transport.sendMail({
        from : `Youssef Essam ${env.email_app_account}`,
        to,
        subject,
        html
    })

}