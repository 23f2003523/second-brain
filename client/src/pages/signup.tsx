import { useRef } from "react"
import { Button } from "../components/Button"
import { Input } from "../components/input"
import {BACKEND_URL} from "../config"
import axios from "axios";
import { useNavigate } from "react-router-dom";



export const Signup = () => {
  const usernameref = useRef<HTMLInputElement>() ;
  const passwordref = useRef<HTMLInputElement>() ;
  const navigate = useNavigate() ;
  async function signup () {
    const username = usernameref.current?.value ;
    const password = passwordref.current?.value ;
    const data = {
      username : username ,
      password : password
    }
    const response = await axios.post(`${BACKEND_URL}/api/v1/signup` , data) ;
    if (response.statusText === "OK"){
      navigate("/login")
    }
  }

  return(
    <div className="h-screen w-screen flex justify-center items-center bg-slate-100">
      <div className="flex flex-col bg-white rounded-2xl justify-center border pb-6 pt-10 px-5 items-center shadow-lg border-gray-500">
        <h1 className="text-3xl text-cyan-500 font-semibold  mb-6">Create Your Account</h1>
        <div className="font-semibold">
          <label className="text-lg" htmlFor="username">Username: </label>
          <Input ref={usernameref} placeholder="eg.. hello123"/>
        </div>
         <div className="font-semibold">
          <label className="text-lg" htmlFor="password">Password: </label>
          <Input ref={passwordref} placeholder="eg.. &23&*&2"/>
        </div>
        <div className="pt-1">
          <Button onClick={signup} varient="submit" size="sm" text="Signup"/>
        </div>
        <div className="mt-4">
          Already have an account  <a className="text-blue-500" href="/login">Login</a>
        </div>
      </div>
    </div>
  )
}