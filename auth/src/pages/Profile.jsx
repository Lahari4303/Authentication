import React, { useState , useEffect } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';

function Profile() {
  const [data,setData] = useState([])
  const [user,setUser] = useState([]) 

  useEffect(() => {
   async function getProfile() {
      // const res = await axios.get("http://localhost:3000/profile", {
      //   headers: {
      //     Authorization: localStorage.getItem("token"),
      //   },
      const res = await axios.get("http://localhost:3000/profile", {
        withCredentials:true
      });
      console.log(res.data)
      setData(res.data.profile) 
      setUser(res.data.email)
    }
   getProfile()
  }, []);

  return (
    <>
    <h1>{user}</h1>
    <div>Profile</div>
    {data.map((ele, key) => (
      <div key={key}>{ele}</div>
    ))}
    <Link to='/dashboard'>Dashboard</Link>
    </>
  )
}

export default Profile

