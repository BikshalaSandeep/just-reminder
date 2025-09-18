import React from 'react'
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom'

const SoftSkills=()=>{
    return<div>
        <h1>Hi bro ! this is softskills page </h1>
    </div>
}

const Technical=()=>{
    const params=useParams();
    console.log(params);

    return<div>
        <h2>this is technical bro </h2>
    </div>
}
const Profile=()=>{
    return<div>
        <h2>This is a profile componet</h2>
        <Link to="/Technical">Technical Page</Link>
    </div>
}



const Routing = () => {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path='/SoftSkilss' Component={SoftSkills}/>
            <Route path='/Technical' Component={Technical}/>
        </Routes>
        </BrowserRouter>
      
    </div>
  )
}

export default Routing
