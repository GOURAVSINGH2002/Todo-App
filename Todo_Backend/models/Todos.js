const mongoose = require("mongoose");

const todo_schema = new mongoose.Schema({
    userid:{type:mongoose.Schema.Types.ObjectId, ref:"Users"},
    title:String,
    description:String,
    completed:Boolean
})

const Todos = mongoose.model("Todos",todo_schema);

module.exports = Todos;