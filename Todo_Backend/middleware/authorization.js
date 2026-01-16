const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const jwt = require("jsonwebtoken");


function authorization(req,res,next){
    const token=req.headers['authorization'];
    if(!token){
        res.json({
            msg:"token not found"
        })
    }
    try{
        const verified = jwt.verify(token,process.env.JWT_SECRET);
        req.user=verified;
        req.userId=verified.userId;
        next();
    }
    catch(err){
        res.json({
            error:"unauthorized"
        })
    }
}

module.exports = authorization;