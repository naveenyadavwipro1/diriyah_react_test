import { useState } from 'react'
import './App.css'
import CCDERoleDashboard from './components/Dashboard'

function App() {
  const [email,setEmail] = useState("")
  const[user,setUser] = useState()

 const handleEmail=(e)=>{
     setEmail(e.target.value)
 }

 const handleSubmit=async(e)=>{
  e.preventDefault()
  console.log("email",email)
    try {
      const resp = await fetch("http://localhost:8080/api/user",{
        method: "POST",
        headers:{"Content-Type" : "application/json"},
        body: JSON.stringify({email})
      })
      
      if(resp.ok){
          const data = await resp.json()
          setUser(data.user)
          
      } else {
        alert("Unauthorized user")
      }
    } catch (error) {
       console.error("Login Failed")
    }
 }

 if(user){
  
    return <CCDERoleDashboard roleProp={user}/>
 }

  return (
    <>
     
      <form onSubmit={handleSubmit}>
      <div style={{display:"flex",justifyContent: "center"}}>
        <label> enter your email</label>
        <input id="email" value={email} onChange={handleEmail}/>
       <button>Launch App</button>
      </div>
      </form>
      {/* <CCDERoleDashboard /> */}
    </>
  )
}

export default App
