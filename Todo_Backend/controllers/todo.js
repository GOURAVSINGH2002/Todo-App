const Todos = require('../models/Todos');

const gettodos = async (req,res)=>{
    const userId = req.userId;
    const todos = await Todos.find({userid:userId});
    res.json({
        todos
    })
}

const posttodo = async(req,res)=>{
    const userId = req.userId;
    const {title,description} = req.body;
    if(title && description){
        const todo = await Todos.create({userid:userId,title,description,completed:false});
        res.status(200).json({
            todo,message:"todo added successfully"
        })
    }
    else{
        res.json({
            message:"enter both title and description"
        })
    }

}

const gettodo = async (req,res)=>{
    const todoId = req.params.todoId;
    const todo = await Todos.findOne({_id:todoId});
    if(todo){
        res.json({todo})
    }
    else{
        res.json({
            message:'todo not found'
        })
    }
}

const updatetodo = async(req,res)=>{
    const todoId = req.params.todoId;
    const {title,description,completed} = req.body;
    const todo = await Todos.findByIdAndUpdate(todoId,{title,description,completed},{new:true});
    if(todo){
        res.json({
            todo,message:'todo updated'
        })
    }
    else{
        res.json({
            message:'todo not found'
        })
    }

}

const deletetodo = async(req,res)=>{
    const todoId = req.params.todoId;
    const todo = await Todos.findByIdAndDelete(todoId);
    if(todo){
        res.json({
            todo,message:'todo deleted'
        })
    }
    else{
        res.json({
            message:'todo not found'
        })
    }
}


module.exports = {gettodos,posttodo,gettodo,updatetodo,deletetodo};