const mongoose = require('mongoose')
require('dotenv').config();
const validator = require("validator");
const Schema =mongoose.Schema;






const userSchema= new Schema({
    fullname : {
        type :String,
        lowercase: true,
        unique: true,
        require : true,
        
    },
    mobile : {
        type :String,
        lowercase: true,
        unique: true
    },
    email:{
        type :String,
        lowercase: true,
        unique: true,
        validate :[validator.isEmail,"please enter a valid email"]
    },
    password:{
        type :String,
        lowercase: true,
      
        require: true,

        validate :[
            {
                validator:value => validator.isStrongPassword(value),
                message:"password must container one more alpha ,charackters and symberls"
            }
        ]
    }, 

    country:
    {
        type :String,
        lowercase: true,
    
    },
    
    

}, {timestamps:true});
