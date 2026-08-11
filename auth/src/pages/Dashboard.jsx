import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
    const [email,setEmail] = useState("")
    const navigate = useNavigate()

    useEffect(()=>{
        async function getEmail(){
            let res = await axios.get("http://localhost:3000/dashboard",{
                withCredentials:true
            })
            console.log(res.data)
            setEmail(res.data)
        }
        getEmail()
    },[])

    async function handleLogout(){
        let res = await axios.post("http://localhost:3000/logout" ,{}, {
            withCredentials : true
        })
        console.log(res.data)
         navigate("/")

    }

  return (
    <>
        <div>Dashboard</div>
        <p>This user is logged in : {email}</p>
        <button onClick={handleLogout}>Log out</button>
    </>

  )
}

export default Dashboard