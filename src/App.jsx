import './App.css'
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import TopSpots from './TopSpots'

function App() {
  const [topspots, setTopspots] = useState([])

  useEffect(() => {
    axios.get('https://ccc.helloworldbox.com/items/top_spots')
      .then(response => setTopspots(response.data.data))
      .catch(error => console.error('Error fetching data:', error));
  }, [])

  return (
    <>
      <div className="container">
        <h1>San Diego Top Spots</h1>
        <p>A list of the top 30 places to see in San Diego, California</p>
        <div>
          <TopSpots spots={topspots}/>
        </div>
      </div>
    </>
  );
};

export default App
