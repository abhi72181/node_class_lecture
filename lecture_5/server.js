import express from 'express';
import dotenv from 'dotenv';
import connectDB from './configs/db.js';
import userRouter from './routes/auth.route.js';
import cookieParser from 'cookie-parser';


await connectDB();
dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;
app.use(cookieParser());
app.use(express.json());
app.use('/api/users', userRouter);

app.get('/',(req, res) => {
  res.send('Server is running');      
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
