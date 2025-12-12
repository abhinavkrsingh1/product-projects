const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/Project-auth").then(()=>{
    console.log("MongoDb connected");
})

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        reuired:true
    },
     email:{
        type:String
    },
     password:{
        type:String
        
    },
     age:{
        type:Number
    },
})

const User = mongoose.model("user",userSchema);

module.exports=User;