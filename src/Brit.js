import React, { useState } from 'react'

const Brit = () => {
    const[count,setCount]=useState(0);

    const increment=()=>{
        //console.log(count);
        setCount(count+1);
        setCount((prev)=>{
            return prev+10;
        }
            )
            setCount(count+20);
        //console.log(count);
    }
    const decrement=()=>{
        setCount(count-1);
    }
  return (
    <div>
        <h1>Britannia</h1>
        <di>
            {count===0 ? <button onClick={increment}>ADD</button>: 
            <div>
                <button onClick={decrement}>Del</button>
                <span>{count}</span>
                <button onClick={increment}>A</button>
                
            </div>}
        </di>
      
    </div>
  )
}

export default Brit
