
import axios from "axios";
import { DeleteIcon } from "../icons/delete";
import { LinkedinIcon } from "../icons/linkedin";
import { ShareIcon } from "../icons/share"
import { TwitterIcon } from "../icons/twitter";
import { YoutubeIcon } from "../icons/youtube";
import { BACKEND_URL } from "../config";

interface cardprops {
  title : string ;
  link : string ;
  id? : string ;
  type : "linkedin" | "tweeter" | "youtube" ;
}

export const Card = (props : cardprops) => {

  async function deleteitem () {
    const data = {
      contentId : props.id 
    }
    const response = await axios.delete(`${BACKEND_URL}/api/v1/delete` , {data , 
      headers : {
        "Authorization" : localStorage.getItem("token") 
      }
    }   
    )
    console.log(response) ;
  }

  return(
    <div className="bg-white m-4 p-6 max-h-96 max-w-80 rounded-md shadow-md outline border-2 outline-slate-300 ">
      <div className="flex justify-between">
        <div className="flex justify-center items-center gap-4">
          {props.type === "linkedin" && <LinkedinIcon/>}
          {props.type === "youtube" && <YoutubeIcon/>}
          {props.type === "tweeter" && <TwitterIcon/>}
          <span className="text-lg font-medium">{props.title}</span>
        </div>
        <div className="flex justify-center items-center gap-4">
          <span className=" cursor-pointer " onClick={deleteitem}><DeleteIcon/></span>
        </div>
      </div>
      <div className="max-w-80 h-80 py-6">
        { props.type === "youtube" && <iframe 
        className="w-full" src={props.link.replace("watch?v=" , "embed/")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen={true}></iframe>}
      
       { props.type === "tweeter" && <blockquote className="twitter-tweet">
          <a href={props.link}></a> 
        </blockquote>}

        { props.type === "linkedin" && <iframe className="w-full h-full" src={props.link}  frameBorder="0"  title="Embedded post"></iframe> }

      </div>
    </div>
  )
}
