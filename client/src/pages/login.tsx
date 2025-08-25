import { useRef } from "react"
import { Button } from "../components/Button"
import { Input } from "../components/input"
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";


export const Login = () => {
  const usernameref = useRef<HTMLInputElement>() ;
  const passwordref = useRef<HTMLInputElement>() ;
  const navigate = useNavigate() ;
  async function signin () {
    const data = {
      username : usernameref.current.value ,
      password : passwordref.current.value 
    }
    const response = await axios.post(`${BACKEND_URL}/api/v1/signin` , data) ;
    console.log(response) ;
    if (response.statusText === "OK"){
      const token = response.data.token ;
      localStorage.setItem("token" , token) ;
      navigate("/") ;
    }
  }
  return(
    <div className="h-screen w-screen flex justify-center items-center bg-slate-100">
      <div className="flex flex-col bg-white rounded-2xl justify-center border pb-6 pt-10 px-5 items-center shadow-lg border-gray-500">
        <h1 className="text-3xl text-cyan-500 font-semibold  mb-6">Second Brain</h1>
        <div className="font-semibold">
          <label className="text-lg" htmlFor="username">Username: </label>
          <Input ref={usernameref} placeholder="eg.. hello123"/>
        </div>
         <div className="font-semibold">
          <label className="text-lg" htmlFor="password">Password: </label>
          <Input ref={passwordref} placeholder="eg.. &23&*&2"/>
        </div>
        <div className="pt-1">
          <Button onClick={signin} varient="submit" size="sm" text="Login"/>
        </div>
        <div className="mt-4">
          Do not have account <a className="text-blue-500" href="/signup">Signup</a>
        </div>
      </div>
    </div>
  )
}