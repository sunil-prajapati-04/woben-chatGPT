import express from 'express';
import bodyParser from 'body-parser';
import './lib/db.js';
import './lib/passport.js';
import cors from 'cors';
import helmet from 'helmet';
import chatgptRoute from './routes/chatgptRoute.js';
import userRoute from './routes/user.Routes.js';
import suggestRoute from './routes/suggest.Route.js';
import passport from 'passport';
import session from 'express-session';
import connectRedis from 'connect-redis';
import redisClient from './lib/redis.js';
import {config} from 'dotenv';
config();

const app  = express();
const Port = process.env.PORT;

app.use(bodyParser.json());
app.use(cors());
app.use(helmet());

const RedisStore = connectRedis(session);
const redisStore = new RedisStore({
    client:redisClient,
    prefix:"sess"
})

app.use(session({
    store:redisStore,
    secret:process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 5, //5 minute
      httpOnly: true,
    },
}))


app.use(passport.initialize());
app.use(passport.session());

app.use('/woben/chatgpt',chatgptRoute);
app.use('/woben/auth',userRoute);
app.use('/woben/feedback',suggestRoute);

app.listen(Port,()=>{
    console.log("Server is listening on Port",Port);
})

