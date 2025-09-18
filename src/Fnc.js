import React, { useState } from 'react'

const Fnc = () => {
    const[count,setCount]=useState(10);

    //console.log("rendered",count);

    const UpdateCount=()=>{
        setCount(count+1);

    }
  return (
    <div>
        <button onClick={UpdateCount}>ADD</button>
        <h3>count:{count}</h3>
      
    </div>
  )
}

export default Fnc
