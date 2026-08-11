import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Signup() {
    const [name , setName] = useState("")
    const [email,setEmail] = useState("")
    const [password , setPassword] =useState("")
    const [confirmPw , setConfirmPw] = useState("")
    const [error , setError] = useState("")

    let navigate = useNavigate()

    function handleSubmit(e){
      e.preventDefault();
      console.log("Form is submitted")
      if(name===""){
        setError("Name is required")
        return
      }
      if(email===""){
        setError("Email is required")
        return 
      }
      if(!email.includes("@")){
        setError("Enter a valid email")
        return
      }
      if(password.lenght<8){
        setError("Password must be atleast 8 characters")
        return
      }
      if(password !== confirmPw){
        setError("Passwords does match")
      }
      setError("SignUp Successful")
      navigate("/")
    }

    function handleSignup(){
      let obj = {
        email,password
      }
      axios.post("http://localhost:3000/signup" , obj)
    }

  return (
    <div>
        <h1>Sign Up</h1>

        <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" placeholder='Enter name' value={name} onChange={(e)=>setName(e.target.value)}/>
        <br/>
        <label>Email</label>
        <input type="emial" placeholder='Enter emial' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <br/>
        <label>Password</label>
        <input type="password" placeholder='Enter password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <br/>
        <label>Confirm Password</label>
        <input type="password" placeholder='Enter password' value={confirmPw} onChange={(e)=>setConfirmPw(e.target.value)}/>
        <p >{error}</p>
        <button onClick={handleSignup} type="submit">Sign Up</button>
        </form>


    </div>
  )
}

export default Signup