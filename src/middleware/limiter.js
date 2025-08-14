import { rateLimit } from 'express-rate-limit'

export const apiLimit = rateLimit({
    windowMs:15*60*1000, //15minutes
    limit:50,  //har IP 15 minute main 50 request kar sakte hain,
    message:{
        status:429,
        message:"wait for 15 minute to make another 50 request"
    }
}) 

