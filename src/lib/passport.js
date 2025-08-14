import passport from "passport";
import GoogleStrategy from 'passport-google-oauth20';
import User from '../model/user.model.js'
import { config } from "dotenv";
config();

passport.use(new GoogleStrategy({
    clientID:process.env.CLIENTID,
    clientSecret:process.env.CLIENTSECRET,
    callbackURL:"http://localhost:8080/woben/auth/google/callback"
}, async(accessToken,refreshToken,profile,done)=>{
    try {
        let user =  await User.findOne({googleId:profile.id});
        if(!user){
            user = await User.create({
                googleId:profile.id,
                username:profile.displayName,
                email:profile.emails[0].value,
            })
        }
        return done(null,user);
    } catch (error) {
        return done(error,null)
    }
}
));


passport.serializeUser((user,done)=>{
    return done(null,user.id);
})

passport.deserializeUser(async(id,done)=>{
    try {
        const user = await User.findById(id).select('-password');
        return done(null,user);
    } catch (error) {
        return done(error,null);
    }
})