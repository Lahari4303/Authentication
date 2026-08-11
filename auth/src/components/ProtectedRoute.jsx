// import React, { useContext } from 'react'
// import { Navigate } from 'react-router-dom'

// function ProtectedRoute({children}) {

//     if(!isLoggedIn){
//         return <Navigate to="/" />
//     }
//    return children
// }

// export default ProtectedRoute



import React, { useContext } from 'react'
import { ContextCreater } from '../context/ContextProvider';

const ProtectedRoute = () => {
    const {user, token} = useContext(ContextCreater)
    
    console.log(user);
    
}

export default ProtectedRoute