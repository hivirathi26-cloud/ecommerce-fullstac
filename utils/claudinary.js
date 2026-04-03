import {v2 as cloudinary} from "cloudinary"
import fs from "fs"

cloudinary.config({
  cloud_name:"dus1h7wpe",
  api_key:"656873654367944",
  api_secret:"l21e7pJti2uVuLl6PBIXKFz8xNM",
});

export const uploadCloudinary=async(localFilePath)=>{
    try {
        if(!localFilePath)
        {
            return null
        }

        const response= await cloudinary.uploader.upload(localFilePath,{
            resource_type:"auto"
        })

       if (fs.existsSync(localFilePath)) {
  fs.unlinkSync(localFilePath);
}
      
        return response ;
    } catch (error) {
        fs.unlinkSync(localFilePath);
        console.log(error)
        console.log("CONFIG:", cloudinary.config());
        return null;
    }
}