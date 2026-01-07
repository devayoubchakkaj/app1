import React from 'react'
import {useState} from 'react'

const ToggleText = () => {
    const [show, setShow] = useState(false)

    const toggle = () => {
        setShow(!show);
    }
  return (
    <div>
       {show && <p>هدا هو النص المخفي الدي اصبح ظاهرا الان </p> }
       <button onClick={toggle}>
        {show ? 'اخفاء' : 'اظهار'}
       </button>
    </div>
  )
}

export default ToggleText