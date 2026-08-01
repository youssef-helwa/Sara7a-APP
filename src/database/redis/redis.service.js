import { Client } from "./redisConnection.js";



export const RevokeToken = async({userId , token} ={}) =>{
    return `revoke::${userId}:${token}`
}

export const set =async({key , value ,ttl} ={}) =>{
    return await Client.set(key , value , {EX : ttl})
}

export const get =async(key) =>{
    return await Client.get(key)
}

export const ttl =async(key) =>{
    return await Client.ttl(key)
}

export const exsist =async(key) =>{
    return await Client.exsist(key)
}


export const redis_delete =async(key) =>{
    return await Client.del(key)
}

export const mGet =async(key) =>{
    return await Client.mGet(key)
}



export const incr = async (key) => {
    return await Client.incr(key);
};


export const expire = async ({key, ttl} = {}) => {
    return await Client.expire(key, ttl);
};