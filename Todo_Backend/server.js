const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');

mongoose.connect(process.env.DB_URL).then(
    console.log('mongoDB connected successfully')
)

const port = parseInt(process.env.PORT) ;

app.use(cors());
app.use(express.json());

app.use('/api/auth',require('./routes/auth'));
app.use('/api',require('./routes/todo'));

app.listen(port, () => {
    console.log(`server running on port ${port}`);
});

