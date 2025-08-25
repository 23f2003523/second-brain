
import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CreateContentModel } from '../components/createcontentmodel'
import { Addicon } from '../icons/add'
import {ShareIcon} from "../icons/share"
import { Sidebar } from '../components/Sidebar'
import axios from 'axios'
import { BACKEND_URL } from '../config'
import { ShareModal } from '../components/sharemodal'


export function Dashboard() {
  const [modalopen , setmodalopen] = useState(false) ;
  const [shareopen , setshareopen] = useState(false) ;
  const [shareurl , setshareurl] = useState("") ;
  const [datas , setdatas] = useState([]) ;
  const [loading , setloading] = useState(true) ;

  async function getcontent() {
    const contents = await axios.get(`${BACKEND_URL}/api/v1/content` , {
      headers : {
        "Authorization" : localStorage.getItem("token") 
      }
    }) ;
     setdatas(contents.data.contents) ;
     console.log(contents.data.contents) ;
     setloading(false) ;
  }

  async function getshareurl() {
    const response = await axios.post(`${BACKEND_URL}/api/v1/brain/share` , {
      share : true
    } , {
      headers : {
        "Authorization" : localStorage.getItem("token")
      }
    })
    setshareurl(response.data.hash)
  }


  useEffect(() => {
    getcontent() 
  }, [modalopen , datas])

  return (
   <div className='flex'>

    <CreateContentModel open={modalopen} onclose={() => setmodalopen(false)} />
    <ShareModal open={shareopen} onclose={() => setshareopen(false)} sharedurl={"http://localhost:5173/share/" + shareurl}/>
    
    <Sidebar/>

      <div className='min-h-screen ml-72 w-full bg-gray-100'>

      <div className=' flex justify-between items-center'>
        <h1 className='px-3 py-3 m-3 font-bold text-3xl font-serif'>All Notes</h1>
      <div className='flex'>

      <Button varient='secondary' size='md' text='Add Content' startIcon={<Addicon/>} onClick={() => setmodalopen(true)}/>

      <span onClick={getshareurl}>
        <Button varient='primary' size='md' text='Share Brain' startIcon={<ShareIcon/>} onClick={() => setshareopen(true)} />
      </span>

      </div>
      </div>

      {/* <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 justify-center justify-items-center '>
        {datas.map(({type , link , title , _id}) => <Card key={_id} link={link} type={type} title={title} id={_id} /> )}
      </div> */}

       {loading ? <div className=' flex justify-center items-center mt-10'>
        <h1 className='font-semibold text-3xl text-gray-500'>Loading...</h1>
      </div> : (datas.length !== 0) ? <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 justify-center justify-items-center'>
        {datas.map(({type , link , title , _id}) => <Card link={link} id={_id} type={type} title={title} /> )}
      </div> : <div>
        <h1 className='font-semibold text-3xl text-red-400  flex justify-center items-center'>You don't have any Notes</h1>
        </div>}


      </div>

   </div>
   
  )
}
