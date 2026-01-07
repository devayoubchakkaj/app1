import React from 'react'
import {useState} from 'react'


const Message = () => {

    const [text,setText] = useState("welcome")
  return (
    <div>
       <p>{text}</p>
       <button onClick={()=> setText('welcome in react')}>cilck me</button> 
    </div>
  )
}

export default Message