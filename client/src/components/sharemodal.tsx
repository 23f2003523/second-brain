import { CrossIcon } from "../icons/cross";
import { Input } from "./input";
import { Button } from "./Button";
import { useRef, useState } from "react";

interface sharemodalprops {
  open : boolean ;
  sharedurl : string ;
  onclose : () => void
}

export const ShareModal = ({sharedurl ,open , onclose}: sharemodalprops) => {
  const [btntext , setbtntext] = useState("Copy") ;
  const urlref = useRef<HTMLInputElement>() ;

  function copyurl () {
    const url = urlref.current?.value ;
    navigator.clipboard.writeText(url) ;
    setbtntext("Copied")
  }

  return(
      <div>
        {open && 
        <div>
  
          <div className="w-screen h-screen bg-gray-800 opacity-90 fixed top-0 left-0 flex justify-center items-center">
          </div>
  
          <div className="w-screen h-screen  fixed top-0 left-0 flex justify-center items-center">
            <div className="bg-white px-2 py-2 ml-72 rounded-lg border-2">
            <div className="flex justify-end">
              <span onClick={() => setbtntext("Copy")}>
                <span className=" cursor-pointer"  onClick={onclose} >
                <CrossIcon/>
              </span>
              </span>
            </div>
            <div className="flex flex-col gap-4 ">
              <div className="font-semibold">
                <label className="text-lg" htmlFor="title">Url: </label>
                <Input value={sharedurl} ref={urlref} />
              </div>
              
              </div>
              <div className="flex justify-center">
              <Button onClick={copyurl} varient="submit" size="md" text={btntext}/>
              </div>
  
          </div>
          </div>
  
        </div>
      }
      
      </div>
    )
}