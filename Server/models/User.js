const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
     name :String,
      email:String,
    password:String,
   
    image:String,
    Bio:String
});



module.exports = mongoose.model("user",userSchema);;