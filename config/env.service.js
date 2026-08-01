import dotenv from "dotenv"


dotenv.config({path : "./config/.env"})

const port = process.env.PORT
const DB_URL = process.env.DATABASEURL
const mood = process.env.MOOD
const hash = process.env.HASH
const admin_signeture = process.env.ADMIN_SIGNETURE
const user_signeture = process.env.USER_SIGNETURE
const admin_Refresh_signeture = process.env.ADMIN_REFRESH_SIGNETURE
const user_Refresh_signeture = process.env.USER_REFRESH_SIGNETURE
const Server_url = process.env.LOCAL_URL
const email_app_account = process.env.EMAIL_APP_ACCOUNT
const email_app_password = process.env.EMAIL_APP_PASSWORD
const redis_url = process.env.REDIS_URL

export const env = {
    port,
    DB_URL,
    mood,
    hash,
    admin_signeture,
    user_signeture,
    admin_Refresh_signeture,
    user_Refresh_signeture,
    Server_url,
    email_app_account,
    email_app_password,
    redis_url
}