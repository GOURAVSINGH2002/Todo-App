const mongoose = require("mongoose");

const user_schema = new mongoose.Schema({
    username:String,
    password:String,
    name:String

})

const Users = mongoose.model("Users",user_schema);

module.exports = Users;
