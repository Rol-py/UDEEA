const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName:{type:String, 
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    yearOfStudy:{
        type:Number,
        required:true,
    },
    occupation:{
        type:String,
        required:true,
    },
    residence:{
        type:String,
        required:true,
    }
})

module.exports = mongoose.model("User" , userSchema);