
const express = require('express');
const app = express();
const movieRouter = require('./routes/movie.route.js');

const logger = (req, res, next) => {
    console.log(`${req.method} request for '${req.url}'`);
     next();
    console.log('hello from logger middleware')
};

// app.use(logger);



app.use(express.json());
app.use((req, res, next) => {
    console.log('hello from middleware');
    next()
    console.log('hello again from middleware after next');
});
 // Middleware to parse JSON bodies



app.get('/',(req,res)=>{
    console.log('Hello from Lecture 4');
    res.send('Hello from Lecture 4');
})

app.get('/about',(req,res)=>{
    console.log('Hello from About');
    res.send('Hello from About');
})

app.post('/login',(req,res)=>{
    const {email,password} = req.body;
    try {
        if(email === '' || password === ''){
            return res.status(400).send('Email and password are required'); 
        }           
} catch (error) {
        console.error('Error processing login:', error);        
        return res.status(500).send('Internal Server Error');       
    }   
    res.send('Login successful');           
}                   
);  

app.use('/movies',movieRouter);



app.listen(8080,()=>{
    console.log('Server is running on port 8080');
})