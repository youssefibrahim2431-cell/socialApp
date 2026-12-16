import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { authContext } from "../../context/AuthContext";

export default function AuthProtected({children}: {children:ReactNode}) {
  
  const {userToken} = useContext(authContext)
      if(!userToken){
          return children;
      }else{
          return <Navigate to={'/Feed'}/>
      }
}
