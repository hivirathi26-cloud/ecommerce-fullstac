import  Jwt  from "jsonwebtoken";
import { User } from "../models/user.js";



export const Auth=async (req,res)=>{
     const token = req.cookies?.AccessToken || req.header("Authorization")?.replace("Bearer ", "");
     
   
     if(!token)
     {       console.log("h1")

       return res.json({"verified":"false"})
     }

      const result=Jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
      

      if(!result)
      {       console.log("h2")

       return res.json({"verified":"false"})
      }
     
     const user=await User.findOne({_id:result._id})

     if(!user){
             console.log("h3")

       return res.json({"verified":"false"})
     }
if(user.Email!=result.Email){
  return res.json({"verified":"false"})
}
     
return res.json({"verified":"true"});
    

}