import React from 'react';

const  moviecard=(movie)=>
{


    return(

        <div className="movie">
            <div>
                
            </div>

            <div>
                <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400'} alt={movie.Title} />
            </div>


            <div>
                <span style={{marginRight: '25px',}}>{movie.Type}</span>
                <span>{movie.Year}</span>
                <h3>{movie.Title}</h3>
            </div>


             <div>
                <p>{movie.Year}</p>
            </div>
        </div>


    )
}

export default moviecard;