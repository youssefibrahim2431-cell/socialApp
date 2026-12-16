import { useContext, type ReactNode } from "react";
import { authContext } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({children}: {children:ReactNode}) {
  
    const {userToken} = useContext(authContext)
    if(userToken){
        return children;
    }else{
        return <Navigate to={'/auth/login'}/>
    }
}
