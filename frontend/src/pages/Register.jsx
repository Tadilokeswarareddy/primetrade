import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const Register = () => {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [email,setEmail]=useState("")
    
    const SendRequest =async (e) =>{
    e.preventDefault()
    try{
      const response = await axios.post("http://127.0.0.1:8000/api/register/",{
        username:username,
        password:password,
        email:email
      })
      setUsername('')
      setPassword('')
      setEmail('')
      navigate('/login')
      console.log(response.data)


    }catch(error){
    console.log(error)
    }
    console.log(username, password,email)
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <form onSubmit={SendRequest} className="bg-black text-white p-8 rounded-xl shadow-lg w-100 h-100 space-y-5">
        <h1 className="text-center text-2xl font-bold mb-4">Register</h1>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 rounded-md bg-white text-black border border-black"/>
        <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-2 rounded-md bg-white text-black border border-black "/>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 rounded-md bg-white text-black border border-black"/>
        <button type="submit" className="w-full p-2 rounded-md bg-white text-black border border-white font-semibold">Submit</button>
      </form>
    </div>
  )
}

export default Register