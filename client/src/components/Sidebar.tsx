import { useLocation, useNavigate } from "react-router-dom"
import { LinkedinIcon } from "../icons/linkedin"
import { Brainlylogo } from "../icons/logo"
import { TwitterIcon } from "../icons/twitter"
import { YoutubeIcon } from "../icons/youtube"
import { SidebarItem } from "./SidebarItem"
import { LogoutIcon } from "../icons/logout"
import { Button } from "./Button"
import { HomeIcon } from "../icons/home"

export const Sidebar = () => {
  const location = useLocation() ;
  const isactive = location.pathname ;
  const navigate = useNavigate() ;

  function logout () {
    localStorage.removeItem("token") ;
    navigate("/login") ;
  }
  return(
    <div className="h-screen fixed bg-white border-r-2 border-gray-200 w-72">
      <h1 className="text-2xl flex items-center font-bold pt-6 pl-4 gap-2
      ">
        <Brainlylogo/>
        Second Brain
      </h1>
      <div className="mt-12 flex flex-col ">
      <SidebarItem onclick={() => {
        navigate("/")
      }} isactive={(isactive) === "/"? true : false} text="Home" icon={<HomeIcon/>}/>
      <SidebarItem onclick={() => {
        navigate("/youtube")
      }} isactive={(isactive) === "/youtube"? true : false} text="Youtube" icon={<YoutubeIcon/>}/>
      <SidebarItem onclick={() => {
        navigate("/tweeter")
      }} isactive={(isactive) === "/tweeter"? true : false}  text="Tweet" icon={<TwitterIcon/>}/>
      <SidebarItem onclick={() => {
        navigate("/linkedin")
      }} isactive={(isactive) === "/linkedin"? true : false}  text="LinkedIn" icon={<LinkedinIcon/>}/>
      </div>
      <div className="flex justify-center items-center gap-1 text-lg text-red-600 font-semibold absolute left-4 bottom-4">
        <Button onClick={logout} varient="logout" size="logout" text="Logout" endIcon={<LogoutIcon/>}/>
      </div>
    </div>
  )
}