
import { useRef, useState } from "react";
import { CrossIcon } from "../icons/cross"
import { Button } from "./Button";
import { Input } from "./input";
import axios from "axios";
import { BACKEND_URL } from "../config";


export const CreateContentModel = ({open , onclose}: any) => {
  const titleref = useRef<HTMLInputElement>() ;
  const linkref = useRef<HTMLInputElement>() ;
  const [contenttype , setcontenttype] = useState("") ;
  async function addcontent () {
    const title = titleref.current?.value ;
    const link = linkref.current?.value ;
    const data = {
      title : title ,
      link : link ,
      type : contenttype 
    }
    const response = await axios.post(`${BACKEND_URL}/api/v1/content` , data , {
      headers : {
        "Authorization" : localStorage.getItem("token") 
      }
    } ) ;
    if (response.statusText === "OK"){
      setcontenttype("") ;
      onclose()
    }
  }
  return(
    <div>
      {open && 
      <div>

        <div className="w-screen h-screen bg-gray-800 opacity-90 fixed top-0 left-0 flex justify-center items-center">
        </div>

        <div className="w-screen  h-screen  fixed top-0 left-0 flex justify-center items-center">
          <div className="bg-white px-2 py-2 rounded-lg ml-72 border-2">
          <div className="flex justify-end">
            <span onClick={() => setcontenttype("")}>
              <span className="cursor-pointer" onClick={onclose} >
              <CrossIcon/>
            </span>
            </span>
          </div>
          <div className="flex flex-col gap-4 ">
            <div className="font-semibold">
              <label className="text-lg" htmlFor="title">Title: </label>
              <Input ref={titleref} placeholder="ABC.."  />
            </div>
            
            <div className="font-semibold">
              <label className="text-lg" htmlFor="link">Link: </label>
              <Input ref={linkref} placeholder="www.google.com"/>
            </div>

            <div>
              <h1 className="text-lg font-semibold">Type: </h1> 
              <div className="flex">
                <Button text="Youtube" onClick={() => {
                  setcontenttype("youtube")
                }} varient={contenttype === "youtube" ? "primary" : "secondary"} size="md"/>

                <Button text="Tweeter" onClick={() => {
                  setcontenttype("tweeter")
                }} varient={contenttype === "tweeter" ? "primary" : "secondary"}  size="md"/>

                <Button text="LinkedIn" onClick={() => {
                  setcontenttype("linkedin")
                }} varient={contenttype === "linkedin" ? "primary" : "secondary"}  size="md"/>
              </div>
            </div>
            
          </div>
          <div className="flex justify-center">
            <Button onClick={addcontent} varient="submit" size="md" text="Submit"/>
          </div>

        </div>
        </div>

        

      </div>
    }
    
    </div>
  )
}
