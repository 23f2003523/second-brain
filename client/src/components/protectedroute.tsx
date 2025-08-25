import { Navigate } from "react-router-dom";

export const ProtecttedRoute = ({children}: any) => {
  const token = localStorage.getItem("token") ;
  if (!token){
    return <Navigate to={"/login"}/> ;
  }
  return children ;
}