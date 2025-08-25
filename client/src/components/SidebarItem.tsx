import type { ReactElement } from "react"

export const SidebarItem = ({text , icon , isactive , onclick} : {
  text : string ;
  icon? : ReactElement ;
  isactive : boolean  ;
  onclick : () => void
}) => {
  const activestyle = "bg-gray-500 text-white" 
  const basestyle = "font-medium flex cursor-pointer items-center text-lg text-gray-600 gap-2"
  const nonactivestyle = "hover:bg-gray-200 transition-all duration-200"
  
  return(
    <div onClick={onclick} className={`${basestyle} ${isactive? activestyle : nonactivestyle}`}>
      <div className=" ml-10 m-4">
        {icon}
      </div>
      <div>
        {text}
      </div>
    </div>
  )
}