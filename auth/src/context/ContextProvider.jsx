import React, { useState ,  createContext  } from 'react'

export const ContextCreater = createContext()

function ContextProvider({children}) {

    const [user , setUser] = useState({email:"lahari@gmail.com",password:"lahari24"})
    const [token , setToken] = useState(null)

    function login(userData , userToken){    
        setUser(userData)
        setToken(userToken)
    } 
    
    function logout(){
    
    }

  return (
    <ContextCreater.Provider value={{user, token , login , logout}}>
        {children}
    </ContextCreater.Provider>
  )
}

export default ContextProvider