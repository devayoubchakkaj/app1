import React from 'react'
import profileImage from './assets/image.jpg'

const ProfileImage = () => {
  return (
    <div>
        <img src={profileImage} alt="image personel"  width="200"/>
        <h3>Ayoub</h3>
        <button>Change Image</button>
    </div>
  )
}

export default ProfileImage