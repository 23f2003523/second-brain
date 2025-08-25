
import { useEffect, useState } from 'react'
import { Card } from '../components/Card'
import axios from 'axios'
import { BACKEND_URL } from '../config'
import { useParams } from 'react-router-dom'


export function ShareBrain() {

  const [datas , setdatas] = useState([]) ;
  const [username , setusername] = useState("") ;

  const { sharelink } = useParams();
  async function getcontent() {
    const contents = await axios.get(`${BACKEND_URL}/api/v1/brain/${sharelink}`) ;
     setdatas(contents.data.content) ;
     setusername(contents.data.username) ;
  }


  useEffect(() => {
    getcontent() 
  }, [])

  return (
   <div className='flex'>

      <div className='min-h-screen w-full bg-gray-100'>

      <div className=' flex justify-between items-center'>
        <h1 className='px-3 flex justify-center items-center gap-2 py-3 m-3 font-bold text-3xl font-serif'><span className='text-teal-700'>{username}</span> <span>Notes</span></h1>
      <div className='flex'>

      </div>
      </div>

    <div className='grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center justify-items-center '>
        {datas.map(({type , link , title , _id}) => <Card key={_id} link={link} type={type} title={title} id={_id} /> )}
      </div>
      </div>

   </div>
   
  )
}
