import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Axio = () => {
    const[data,setData]=useState(null);

    useEffect(()=>{
        (async function(){
            const response=await axios({url:"https://api.postalpincode.in/pincode/500060",method:"GET"})
            .then((response)=>setData(response.data))
            .catch((error)=>console.error("mounted"))

        })();

    },[]);

    if(data===null) return <p>Loading...</p>

   
  return (
    <div>
        {JSON.stringify(data)}
        

      
    </div>
  )
}

export default Axio
