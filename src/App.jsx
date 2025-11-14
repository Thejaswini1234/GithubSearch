import axios from "axios"
import { useState } from "react";

const App=()=>{
  const [username,setUsername]=useState('')

  const [user,setUser]=useState({});

   const searchGithub=async (name)=>{

   const {data}=await axios.get(`https://api.github.com/users/${name}`);

   console.log(data);

   setUser(data);
    
   }


 const searchUser=()=>{
  console.log(username);
  searchGithub(username);
 }

  return(

    <>
      <h1>GitHub Search</h1>

      <input  onChange={(e)=>setUsername(e.target.value)}type="text" placeholder="Search github username" />
      <button onClick={searchUser}> Search</button>
      <img src={user.avatar_url } />
      <h2>{user.name}</h2>
      <p>{user.company}</p>
      
  
    </>
  )
}
export default App;