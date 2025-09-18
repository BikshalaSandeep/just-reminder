import React, { useState } from 'react'

const Inc = () => {
    const[count,setCount]=useState(10);
  return (
    <div>
        <h1>count:{count}</h1>
      <button onClick={()=>setCount((count)=>count+1)}>incs</button>
    </div>
  )
}

export default Inc
