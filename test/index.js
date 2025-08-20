
import express from 'express';
import dotenv from 'dotenv'
import connectDB from './configs/db.js';


dotenv.config()
await connectDB();
const app = express();

app.get("/",(req,res)=>{
    res.send('Home page')
})

app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`)
})