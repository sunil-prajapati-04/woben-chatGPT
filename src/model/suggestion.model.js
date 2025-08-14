import mongoose from "mongoose";

const suggestionSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"chatgptUser",
        required:true
    },
    suggestion:{
        type:String
    },
    designation:{
        type:String
    }
})

const suggestionBox = mongoose.model("suggestionBox",suggestionSchema);

export default suggestionBox;