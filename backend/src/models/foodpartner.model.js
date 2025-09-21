const mongoose=require('mongoose');

const FoodpartnerSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
})

const FoodpartnerModel = mongoose.model("foodpartner",FoodpartnerSchema);
module.exports=FoodpartnerModel;