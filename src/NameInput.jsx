import React, { useState } from 'react'

const NameInput = () => {
    const [name , setName] = useState("");

    const handleChange = (event) =>{
       setName(event.target.value);
    }
  return (
    <div>
        <input type="text"
        placeholder="enter your name"
        value={name}
        onChange={handleChange}
        
        
        />

        <p>your name is : {name}</p>
    </div>
  )
}

export default NameInput