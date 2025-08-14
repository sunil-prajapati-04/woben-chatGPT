import Suggest from '../model/suggestion.model.js';
import User from '../model/user.model.js';

export const suggestionBox = async(req,res)=>{
    try {
        const userId = req.user.id;
        const {suggestion,designation} = req.body;
        if(!suggestion || !designation){
            return res.status(404).json({message:"All fields are required"});
        }
        const newSuggestion = new Suggest({
            userId,
            suggestion,
            designation
        })
        const respon = await newSuggestion.save();
        console.log(respon);
        return res.status(200).json({message:"Thanks for your valuable Suggestion"})
    } catch (error) {
        console.log("error in suggestionBox controller",error);
        return res.status(500).json({message:"Internal server error"})
    }
}
