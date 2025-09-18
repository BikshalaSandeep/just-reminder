import React, { useEffect, useState } from 'react'

const Time = () => {
    const[time,setTime]=useState(Date.now());

    useEffect(()=>{
        const Id=setInterval(()=>{
            setTime(Date.now(),1000);

            return(()=>clearInterval(Id));


        })

    },[]);
  return (
    <div>
        <h1>Digital clock</h1>
        {new Date(time).toLocaleDateString()}
      
    </div>
  )
}

export default Time
