import React, { useState } from 'react'

const Studen = () => {
    const[students,setStudents]=useState(["sandeep","sai"]);

    const addUser=()=>{
        setStudents((prev)=>{
            return [...prev,"surajkumar","man"];

        });
    }



  return (
    <div>
        <h4>users : </h4>
        <div>
            {students.map(student=><p>{student}</p>

            )}
        </div>
        <button onClick={addUser}>ADD usersssss</button>
      
    </div>
  )
}

export default Studen
