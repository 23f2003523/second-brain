
import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CreateContentModel } from '../components/createcontentmodel'
import { Addicon } from '../icons/add'
import { Sidebar } from '../components/Sidebar'
import axios from 'axios'
import { BACKEND_URL } from '../config'


export function LinkedinDashboard() {
  const [modalopen , setmodalopen] = useState(false) ;
  const [datas , setdatas] = useState([]) ;
  const [loading , setloading] = useState(true) ;

  async function getcontent() {
    const contents = await axios.get(`${BACKEND_URL}/api/v1/content/linkedin` , {
      headers : {
        "Authorization" : localStorage.getItem("token") 
      }
    }) ;
     setdatas(contents.data.contents) ;
     setloading(false) ;
  }
  useEffect(() => {
    getcontent() 
  }, [modalopen , datas])

  return (
   <div className='flex'>

    <CreateContentModel open={modalopen} onclose={() => setmodalopen(false)} />
    
    <Sidebar/>

      <div className='min-h-screen ml-72 w-full bg-gray-100'>

      <div className=' flex justify-between items-center'>
        <h1 className='px-3 py-3 m-3 font-bold text-3xl font-serif'>LinkedIn Notes</h1>
      <div className='flex'>
      <Button varient='secondary' size='md' text='Add Content' startIcon={<Addicon/>} onClick={() => setmodalopen(true)}/>
      </div>
      </div>

      {loading ? <div className=' flex justify-center items-center mt-10'>
        <h1 className='font-semibold text-3xl text-gray-500'>Loading...</h1>
      </div> : (datas.length !== 0) ? <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 justify-center justify-items-center'>
        {datas.map(({type , link , title , _id}) => <Card link={link} id={_id} type={type} title={title} /> )}
      </div> : <div>
        <h1 className='font-semibold text-3xl text-red-400  flex justify-center items-center'>You don't have any Linkedin Notes</h1>
        </div>}

      </div>

   </div>
   
  )
}

