import OpenAI from 'openai';
import { config } from 'dotenv';
config();

const apiKey = process.env.ACCESSTOKEN;
const client = new OpenAI({
    apiKey:apiKey
});

export const searchTextContent = async(req,res)=>{
    try {
        const prompt = req.body.prompt;
        if(!prompt){
            return res.status(404).json({message:"Provide valid prompt"});
        }
        const responses = await client.responses.create({
            model:'gpt-4.1-mini',
            input:prompt
        })
        const obj = {
            Prompt:prompt,
            Output:responses.output_text.split(/\n\d+\.\s+/).filter(p => p.trim() !== "")  //paragraph ko points wise kar rahe hain aur filter method uss ek ek line ko leta hain aur aage piche ke sapce ko hata deta hain(trim) aur phir se ek array main store kar deta hai 
        }
        console.log(responses);
        return res.status(200).json({obj})
    } catch (error) {
        console.log("error in searchContent controller",error);
        res.status(500).json({message:"Internal Server error"});
    }
}