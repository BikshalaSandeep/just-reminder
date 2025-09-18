import React, { useEffect, useState } from 'react'

const Use = () => {

    const[count,setCount]=useState(0);
    useEffect(function(){
        console.log("ui get mounted");
    },[count]);
  return (
    <div>
        <h1>Introduction to the useEffect</h1>
        <p>count:{count}</p>
        <button onClick={()=>setCount(count+1)}>Update</button>
      
    </div>
  )
}

export default Use
