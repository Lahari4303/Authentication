import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div>
        <Link to={"/"}>Login</Link>
        <Link to={"/signup"} >Sign Up</Link>
        <Link to={"/profile"}>Profile</Link>
    </div>
  )
}

export default Navbar