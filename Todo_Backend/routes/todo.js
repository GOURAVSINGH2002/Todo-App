const express = require('express');
const authorization = require('../middleware/authorization');
const Todos = require('../models/Todos');
const router = express.Router();
const {gettodos,posttodo,gettodo,updatetodo,deletetodo} = require('../controllers/todo');


router.get('/todos',authorization,gettodos);

router.post('/todo',authorization,posttodo);

router.get('/todo/:todoId',authorization,gettodo);

router.put('/todo/:todoId',authorization,updatetodo);

router.delete('/todo/:todoId',authorization,deletetodo);

module.exports=router;