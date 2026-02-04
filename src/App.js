  import './App.css';
import { useState, useEffect } from 'react';
import React from 'react';
import moviecard from './movieobj.jsx';







const API = "http://www.omdbapi.com?apikey=93245e7e";



function App() {

  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');


//Get Movies from API
  const searchMovies = async (title) => {
  const response = await fetch(`${API}&s=${title}`);
  const data = await response.json();
  setMovies(data.Search);
};



//Handle Search Event
  const handleSearch = () => {
    if (searchTerm.trim()) {
      searchMovies(searchTerm);
    }
  };


  //After say the page reloads then initial results will be search results for Batman
  useEffect(() => {
    searchMovies('Batman');
  }, []);

  return (
    <div className="app">
      <h1>MovieSite</h1>

      <div className="search">
        <input 
          placeholder="Search for movies"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button style={{height:'25px', borderRadius: '5px', fontSize: '20px'}} onClick={handleSearch}>Search</button>
      </div>

      {
        movies?.length > 0
        ? (
          <div className="container">
            {movies.map((movie) => (
              moviecard(movie)
            ))}

            
          </div>
        ) : (
          <div className="empty">
            <h2>No movies found</h2>
          </div>
        )
      }
    </div>
  );
}

export default App;
