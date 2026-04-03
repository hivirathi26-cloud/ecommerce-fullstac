import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const userSchema=new mongoose.Schema(
    {
        UserName:{
            type:String,
            required:true,
            unique:true,
            trim:true,
            lowercase:true,
            index:true,
        },
        Password:{
            type:String,
            required:[true,"Password is Required"],
            trim:true,
        },
        Email:{
            type:String,
            required:true,
            unique:true
        },
        ProfilePhoto:{
            type:String,
            
        },
        FullName:{
            type:String,
            required:true,
            trim:true
        }
    }
)
userSchema.pre("save", async function() {

    if (!this.isModified("Password")) return next();

    this.Password = await bcrypt.hash(this.Password, 10);

    return
});

userSchema.methods.isPasswordCorrect=async function(Password)
    {
        
         return await bcrypt.compare(Password,this.Password)
        
    }
userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            Email: this.Email,
            UserName: this.UserName,
            FullName: this.FullName,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

userSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

export const User=mongoose.model("User",userSchema);