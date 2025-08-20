const express = require('express');
const app = express();

// Middleware 1
app.use((req, res, next) => {
    console.log('M1 - Before next()');   
    next();
    console.log('M1 - After next()');
});

// Middleware 2
app.use((req, res, next) => {
    console.log('M2 - Before next()');
    next();
    console.log('M2 - After next()');
});

// Middleware 3
app.use((req, res, next) => {
    console.log('M3 - Before next()');
    next();
    console.log('M3 - After next()');
});

// Route handler
app.get('/', (req, res) => {
    console.log('Route Handler Executed');
    res.send('Check your console for execution order!');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
