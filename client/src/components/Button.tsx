import type { ReactElement } from "react";

interface Buttonprops  {
  varient : "primary" | "secondary" | "submit" | "logout";
  size : "sm" | "md" | "lg" | "logout";
  text : string ;
  startIcon? : ReactElement ;
  endIcon? :ReactElement ;
  onClick? : () => void ;
}

const varientstyle = {
  "primary" : "bg-sky-600 text-white " ,
  "secondary" : "bg-sky-200 text-sky-700" ,
  "submit" : "bg-green-800 text-white" ,
  "logout" : "bg-red-100 text-red-600" 
}
const defaultstyle  = "font-medium flex justify-center items-center gap-4"

const sizestyle = {
  "sm" : "px-2 py-2 m-2 rounded-sm" ,
  "md" : "px-3 py-3 m-3 rounded-md" ,
  "lg" : "px-4 py-4 m-4 rounded-lg" ,
  "logout" : "py-3 px-2 border-2 rounded-2xl"
}

export const Button = (props: Buttonprops) => {
  
  return (
    <button onClick={props.onClick} className={` ${defaultstyle} ${varientstyle[props.varient]} ${sizestyle[props.size]}`}>
      {props.startIcon} {props.text} {props.endIcon}
    </button>
  )
}