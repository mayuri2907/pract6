import React from 'react'
// import Card from './Components/Card'
// import Navbar from './Components/Navbar'
// import {Bookmark} from '/lucide-react'

import photo from "./assets/photo.jpg";
import { Bookmark } from "lucide-react";

const App = () => {
  return (
    <div className="parent">

      <div className="card">
        <div className="top">
          <img src={photo} alt="photo" className="photo" />
          
          <button>
            save <Bookmark />
          </button>
        </div>
        <div>
        <div className="center">
        <h3>Amazon <span>5 days ago</span></h3>
        <h2>Senior UI/UX designer</h2>
        <div className="tag">
          <h4>Part Time</h4>
          <h4>Senior level</h4>
        </div>
        </div>
        </div>
        <div className="bottom">
          <div>
              <h3>$120/hr</h3>
              <p>Mumbai,India</p>
            <button>Apply Now</button>
          </div>

        </div>

      </div>

    
      {/* <Navbar/>
      <Navbar/>
      <div className='card'>
        <h1>Mayuri vaishnav</h1>
        <p>Lorem ipsum dolor sit amet cprehenderit modi et deleniti cum?
        </p>
      </div>
      <div>
        <Card/>
        <Card />
      </div> */}

    </div>
    
  )
}

export default App
