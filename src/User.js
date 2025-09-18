import React from 'react'

const Members=[
    {id:2888,name:"sai"},
    {id:2,name:"a"},
    {id:28,name:"ai"},
    {id:8,name:"s"}
]





const User = () => {
  return (
    <div>
      {Members.map((Member)=><p key={Member.id}>{Member.name}</p>)}
    </div>
  )
}

export default User
