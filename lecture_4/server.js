
const express = require('express');
const app = express();
const fs=require('fs');
app.use(express.json()); // Middleware to parse JSON bodies
app.get('/',(req,res)=>{
    res.send('Hello from Lecture 4');
})






app.listen(8080,()=>{
    console.log('Server is running on port 8080');
})