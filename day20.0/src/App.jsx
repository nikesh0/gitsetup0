import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Login from './auth/Login.jsx'
import SignUp from './auth/SignUp.jsx'
import myContext from './store/myContext.jsx'
import { useEffect, useState } from 'react'

export default function App() {
  const [user, setUser] = useState(null);
  useEffect(()=>{
    const user = localStorage.getItem('user');
    if (user){
      setUser(JSON.parse(user));
    }
  },[]);
  
  return (
    <myContext.Provider value={{user,setUser}}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
    </myContext.Provider>
  )
}
