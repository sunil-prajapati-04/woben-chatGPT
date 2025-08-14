import Redis from 'ioredis';
import { config } from 'dotenv';
config();

const redisClient = new Redis({
    host:process.env.REDIS_HOST,
    port:process.env.REDIS_PORT
})

redisClient.on('connect',()=>{
    console.log("redis connected");
})

redisClient.on('error',(err)=>{
    console.log("redis failed to connect",err);
})

export default redisClient;
