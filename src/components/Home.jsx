import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
const MOVIE_API = 'https://api.themoviedb.org/3/discover/movie?api_key=37d4e056c75de20005e582d0fe41d3f7'
const IMAGE_API='https://image.tmdb.org/t/p/w500'
const Home=() => {
    const [user,setUser]=useState([])
const [movies,setMovies]=useState([])
const navigate=useNavigate()
useEffect(() => {
axios.get(MOVIE_API).then((resp) =>{
setMovies(resp.data.results);
})
},[]);
useEffect(() => {
    const user = localStorage.getItem('userEmail');
    if (!user) {
    navigate('/login');
    }
    },[]);

const handleClick=(movie)=>{
navigate('/movie/'+movie.Id, {state: movie});
}

return(
<div style={{padding:40, display: 'flex', flexWrap:'wrap'}}>
{movies.map(movie => {
return(
<div key={movie.id}>
<Card onClick={()=>handleClick(movie)}  style={{ width: '16rem', padding:25, height:'auto', overflow:'hidden', margin:10}}>
<Card.Img src={IMAGE_API + movie.poster_path} width={80} ></Card.Img>
<Card.Title>{movie.title}</Card.Title>

</Card>
</div> 
)

})}

</div>
)
}
export default Home;