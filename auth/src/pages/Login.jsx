import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ContextCreater } from '../context/ContextProvider'
import axios from "axios"


function Login() {
  const [email,setEmail] = useState("")
  const [password , setPassword] = useState("")
  const [error, setError] = useState("")

  const {login} = useContext(ContextCreater)
  const navigate = useNavigate();

  function handleSubmit(e){
    e.preventDefault()
    // console.log("Form is submitted")
    if(email===""){
      setError("Enter your email")
      return
    }
    if(!email.includes("@")){
      setError("Enter a valid email")
      return
    }
    if(password.length<8){
      setError("Password should have atleast 8 characters")
      return
    }
    

  }

  async function handleLogin(){
    let obj = {
      email,password
    }
    // console.log(obj)
   
    const res = await axios.post("http://localhost:3000/login",obj,{
      withCredentials:true
    })

    // console.log(res.data)
    // localStorage.setItem("token", res.data.token)
    navigate("/profile")
  }

  return (
    <div>
      <h2>Login Form</h2>

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input type="emial" placeholder="Enter name" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <br/>
        <label>Password</label>
        <input type="emial" placeholder="Enter your password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <br/>
        <p>{error}</p>
        <button onClick={handleLogin} type='submit'>Login</button>
      </form>
    </div>
  )
}

export default Login
 