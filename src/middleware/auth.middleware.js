
export const isAuth =(req,res,next)=>{
    try {
        if(req.Authenticated || req.user){
            return next();
        }
        if(req.Authenticated || !req.user){
            return res.status(404).json({message:"user not found"})
        }
        return res.status(505).json({message:"Session Expired!, Please Login Again"});
    } catch (error) {
        console.log("error in auth middelware controller:",error);
        return res.status(500).json({message:"Unauthorized"});
    }
}