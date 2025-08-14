import User from '../model/user.model.js';

export const googleCallbackUrl= async(req,res)=>{
    try {
        const user = req.user;
        if(!user){
            return res.status(404).json({message:"Authentication failed"})
        }
        return res.status(200).json({message:"Google Login Successfully"})
    } catch (error) {
        console.log("error in googleCallbackUrl controller",error);
        return res.status(505).json({message:"Internal server error"})
    }
}

export const signup = async(req,res)=>{
    try {
        const {username,email,password} = req.body;
        if(!username || !email || !password){
            return res.status(404).json({message:"All fields are required"})
        }
        if(!email.startsWith("")){
            return res.status(404).json({message:"Provide valid email"});
        }
        if(password.length < 6){
            return res.status(400).json({message:"Password must atleast 6 character"})
        }
        const newUser = new User({
            username,
            email,
            password
        })
        const respon = await newUser.save();
        return res.status(200).json({message:"User Registered Successfully",respon});
    } catch (error) {
        console.log("error in signup controller",error);
        return res.status(505).json({message:"Internal server error"})
    }
}

export const login  = async(req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user || !(await user.comparePassword(password))){
            return res.status(404).json({message:"Invaild username or password"})
        }
        req.logIn(user,(err)=>{
            if(err){
                return res.status(505).json({message:"login failed"})
            }
            console.log(user);
            return res.status(200).json({message:"Login successfully"})
        })
    } catch (error) {
        console.log("error in login controller",error);
        return res.status(500).json({message:"Internal server error"})
    }
} 

export const myProfile = async(req,res)=>{
    try {
        const user = req.user;
        return res.status(200).json(user);
    } catch (error) {
        console.log("error in myProfile controller",error);
        return res.status(505).json({message:"Internal server error"})
    }
}

export const logout = async(req,res)=>{
    const user = req.user;
     req.logout(user,(err)=>{
            if(err){
                console.log("error in logout controller :",err);
                return res.status(505).json({message:"Internal server error"})
            }
            req.session.destroy((err)=>{
                if(err){
                    console.log("error in destroying session",err);
                    return res.status(505).json({message:"logout failed"})
                }
                res.clearCookie("connect.sid")
                return res.status(200).json({message:"Logout successfully"})
            })
        })

}