const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require("express");
const jwt = require("jsonwebtoken");
const Users = require("../models/Users");
const bcrypt = require("bcrypt");

const {signupSchema,loginSchema} = require("../middleware/zod_users");

const login = async (req,res)=>{
    const {username,password} = req.body;

    const response  = loginSchema.safeParse({username,password});
    if(response.success){
        const user = await Users.findOne({username});
        if(!user){
            res.status(401).json({
                messsage:"user not found"
            })
        }
        const result =await  bcrypt.compare(password,user.password);
        if(!result){
            res.status(401).json({
                message:"wrong credential"
            })
        }
        const token = jwt.sign({username,userId:user._id},process.env.JWT_SECRET);
        res.status(200).json({
            token
        })
    }
    else{
        res.status(401).json({
            message:"Invalid input"
        })
    }
}


const register = async(req,res)=>{
    const {username,password,name} = req.body;

    const response = signupSchema.safeParse({username,password,name});
    if(response.success){

        const user =  await Users.findOne({username});

        if(user){
            res.status(401).json({
                message:"user already exist"
            })
        }
        const hashedpassword = await bcrypt.hash(password,10);
        const newuser =await Users.create({username,password:hashedpassword,name});

        const token = jwt.sign({username,userId:newuser._id},process.env.JWT_SECRET);
        res.status(200).json({
            token
        });

    }
    else{
        res.status(401).json({
            message:"Invalid input"
        })
    }
}

module.exports = {login,register};