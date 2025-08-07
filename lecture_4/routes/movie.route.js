const express = require('express');
const fs = require('fs');
const movieRouter = express.Router();
movieRouter.get('/movies',(req,res)=>{

    // console.log(req.query);
    const {year,title}=req.query

   const data=fs.readFileSync('./db.json','utf-8');
   const parsed_data=JSON.parse(data);

   if(year && title){
       const filtered_movies = parsed_data.movies.filter(movie => movie.year === Number(year) && movie.title.toLowerCase() === title.toLowerCase());
       return res.send(filtered_movies);    
    }
    else if(year){
         const filtered_movies = parsed_data.movies.filter(movie => movie.year === Number(year));
         return res.send(filtered_movies);    
     }  
    else if(title){
        const filtered_movies = parsed_data.movies.filter(movie => movie.title.toLowerCase() === title.toLowerCase());
        return res.send(filtered_movies);       

    }
    return res.send(parsed_data.movies);            
            
})

movieRouter.post('/movies/create',(req,res)=>{
    console.log(req.body);

    const data=fs.readFileSync('./db.json','utf-8');
    const parsed_data=JSON.parse(data);
    parsed_data.movies.push(req.body)

    console.log(parsed_data.movies);
    fs.writeFileSync('./db.json',JSON.stringify(parsed_data));
    res.send('Movie added successfully');
})

movieRouter.get('/movies/:year',(req,res)=>{
    const year= Number(req.params.year);

    const data=fs.readFileSync('./db.json','utf-8');
    const parsed_data=JSON.parse(data);
    const movies_2012 = parsed_data.movies.filter(movie => movie.year === year);
    console.log(movies_2012);

    res.send(movies_2012);
})

movieRouter.put('/movies/:id',(req,res)=>{
    const id = Number(req.params.id);
    const updatedMovie = req.body;  

    const data = fs.readFileSync('./db.json', 'utf-8');         
    const parsed_data = JSON.parse(data);   
    const movieIndex = parsed_data.movies.findIndex(movie => movie.id === id);
    if (movieIndex !== -1) {
        // console.log(movieIndex);
        // console.log(parsed_data.movies[movieIndex]);
        parsed_data.movies[movieIndex] = { ...parsed_data.movies[movieIndex], ...updatedMovie };
        console.log(parsed_data.movies);
        // fs.writeFileSync('./db.json', JSON.stringify(parsed_data));
        res.send('Movie updated successfully');
    } else {
        res.status(404).send('Movie not found');
    }
}   )