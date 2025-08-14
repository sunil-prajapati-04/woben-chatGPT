import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    googleId:{
        type:String,
    },
    username:{
        type:String,
    },
    email:{
        type:String
    },
    password:{
        type:String,
        minlength:6
    }
})

userSchema.pre('save',async function(next){
    try {
        const user = this;
        if(!user.isModified('password')){
            return next;
        }
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(user.password,salt);
        user.password = hashPassword;
        return next();
    } catch (error) {
        throw next(error);
    }
})

userSchema.methods.comparePassword = async function(userPassword){
    try {
        const isMatch  = await bcrypt.compare(userPassword,this.password);
        return isMatch;
    } catch (error) {
        return error;
    }
}

const chatgptUser = mongoose.model("chatgptUser",userSchema);

export default chatgptUser;