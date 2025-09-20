const userModel=require("../models/user.model")
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const { options } = require("../app");
async function registerUser(req,res){

    const{fullName,email,password}=req.body;
     

    const isuserexist = await userModel.findOne({email});
    if(isuserexist){
        return res.status(400).json({
            message:"User already exists"
        })
    }

    const hashpassword= await bcrypt.hash(password,10);

    const user = await userModel.create({
        fullName,
        email,
        password:hashpassword
    })

    const token= await jwt.sign({
        id:user._id,
    },"7e69b6bfbe52eeaca4662fc2675dcb8383a77946")
    res.cookie("token",token);
    res.status(201).json({
        message:"User generated succcesfully",
        user:{
            _id:user._id,
            email:user.email,
            fullName:user.fullName
        }
    })
}

async function loginUser(req,res){
    const{email,password}=req.body;
    if(!email|| !password){
        res.status(400).json({
            message:"Credential missing"
        })
        return
    }

    const existUser = await userModel.findOne({email});
    if(!existUser){
        res.status(401).json({
            message:"User doesnt exist"
        })
        return
    }
    const isPassword = await bcrypt.compare(password,hashpassword)
    const token = jwt.sign(email,secret,options)

    if(isPassword){
        return res.json({
            message:token
        })
    }


}


module.exports={
    registerUser,
     
}