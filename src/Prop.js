

import React, { createContext, useContext } from 'react'

const User=createContext();
const Parent=({a})=>{
    return <div>
        <h3>hiiiii</h3>
        <span>{a}</span>
    </div>


    
}
const Child=({a})=>{
        const value=useContext(User);

    return<div>
        <h2>hjnkjmkmkmkk</h2>
        <span>{a}</span>
    </div>
}

const Prop = () => {
    let a=10;

    
  return (
    <div>
        <h1>This is the prop drilling</h1>
        <User.Provider value={{name:"sand"}}>
            <Child/>

        </User.Provider>
      
    </div>
  )
}

export default Prop
