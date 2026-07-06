import React, { useState } from 'react';

function StreamList() {
  const [input, setInput] = useState('');
  const [movies, setMovies] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Input:", input);
	setMovies([...movies, input]);	
    setInput('');
  };

  return (
    <div className="page">
      <h1>Welcome to StreamList 🎥</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a movie or show..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>
	  <h3>Movie List</h3>
	  <ul>
	  {movies.map((movie, index) => (
		<li key={index}>{movie}</li>
	  ))}
	  </ul>
	  
	  
    </div>
  );
}

export default StreamList;
