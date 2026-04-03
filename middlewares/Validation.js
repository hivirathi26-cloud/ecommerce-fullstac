import jwt from "jsonwebtoken"
import { User } from "../models/user.js";



export const Validate=async (req,res,next)=>{
            const token = req.cookies?.AccessToken || req.header("Authorization")?.replace("Bearer ", "")
            const result= jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
            if(!result){
               return res.json({"message":"Unauthenticated"});
            }
            const user=User.findOne({_id:result._id});
            if(!user){
                return res.json({"message":"Invalid User"});
            }
             
            

         return next();
}