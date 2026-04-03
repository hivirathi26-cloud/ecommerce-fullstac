import { Router } from "express";
import { Login, SignUp } from "../controllers/index.js";
import { func } from "../controllers/Products.js";
import { upload } from "../middlewares/multer.js";
import { Product } from "../models/products.js";
import { Delete } from "../controllers/ProductDelete.js";
import {Validate} from "../middlewares/Validation.js"
import { Auth } from "../controllers/Auth.js";

export const routes= Router();
 
routes.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

routes.post('/login',Login);
routes.post('/signup',SignUp);
routes.post('/admin',upload.fields([
  {name:"image",
  
  }
]),func)
routes.get('/auth',Auth);

routes.get('/retrieve',Validate,async(req,res)=>{
  const AllProducts=await Product.find({});
    
    
     res.json({ans:AllProducts})
})

routes.post('/delete',Delete);