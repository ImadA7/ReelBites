const mongoose=require('mongoose');

const UserSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String
    }
})


const userModel = mongoose.model("user",UserSchema);

module.exports=userModel;