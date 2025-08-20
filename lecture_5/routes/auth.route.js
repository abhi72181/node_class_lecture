import express from 'express';
import bcrypt from 'bcrypt';
import User from '../models/User.js'; // Assuming you have a User model defined in models
import jwt from 'jsonwebtoken'
const userRouter= express.Router();

// userRouter.post('/register', async (req, res) => {
//     try{
//         const { name, email, password,role } = req.body;
//         if (!name || !password) {
//             return res.status(400).json({ message: 'Username and password are required' });
//         }
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ message: 'User already exists' });
//         }
//         const hashedPassword = await bcrypt.hash(password, 10);
//         const newUser= new User({
//             name,
//             email,
//             password: hashedPassword,
//             role: role || 'user' 
//         });
//         await newUser.save()
//         res.status(201).json({ message: 'User registered successfully', user: { newUser } });
//     }catch (error) {
//         res.status(500).json({ message: 'Server error' });
//     }
// });

userRouter.post('/login',async (req,res)=>{
   try{
    const {email,password}=req.body
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ message: 'Invalid email or password' });
    } 
    const token = jwt.sign({ id: user._id,role:user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.cookie('token', token, { httpOnly: true }); 

    res.status(200).json({ message: 'Login successful', user: { name: user.name, email: user.email , token} });
   }catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
})

export default userRouter;