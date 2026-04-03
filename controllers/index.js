import {User} from '../models/user.js'

 export const Login=async (req,res)=>
{
    const {Email,Password}=req.body;
    
   
    if(!Email || !Password){
    return res.status(400).json({ success:false, message: "Email or Password is Empty" });
}
      const user = await User.findOne({Email})
      
     if(!user){
    return res.status(404).json({ success:false, message: "User does not exist","verified":'false' });
}

if(!(await user.isPasswordCorrect(Password))){
return res.status(401).json({ success:false, message: "Incorrect Password","verified":'false' });}

      req.user=user;
       const AccessToken=user.generateAccessToken();
       const RefreshToken=user.generateRefreshToken();
       const options = {
        httpOnly: true,
        secure: false,
        sameSite:"lax",
        path: "/"  
    }
      return res.cookie("AccessToken",AccessToken,options).cookie("RefreshToken",RefreshToken,options).status(200).json({"verified":'true',"Name":user.FullName,"Email":user.Email});
       

}

export const SignUp=async (req,res)=>
{console.log(req.body)
    const {UserName,FullName,Password,Email}=req.body;

    if (
        [FullName, Email, UserName, Password].some((field) => field?.trim() === "")
    ) {
        throw Error("All fields are required")
    }

    const existedUser = await User.findOne({
        $or: [{ UserName }, { Email }]
    })

    if (existedUser) {
        throw new Error( "User with email or username already exists")
    }

    const user=User.create({
        FullName,
        UserName,
        Email,
        Password,
    })

    const created=User.findById(user._id).select("-Password -RefreshToken");
    if(!created)
    {
        throw Error("something went wrong");
    }

    return res.send("User Created Successfully");
}

const LogoutUser=async(req,res)=>{
    await User.findByIdAndUpdate(req.user._id,{
        $unset:{
            RefreshToken:1
        }
    },{
        new:true
    })

     const options = {
        httpOnly: true,
        secure: true
    }

    return res
    .status(200)
    .clearCookie("AccessToken", options)
    .clearCookie("RefreshToken", options)
    

}