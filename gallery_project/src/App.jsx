import React, { useEffect, useState } from 'react'
import axios from 'axios' 

const App = () => {

  const [userData , setUserData] = useState([]);

  const [index , setIndex] = useState(1);

  const clickMe = async() =>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)

    setUserData(response.data);
    console.log(userData)
  }

  useEffect(() =>{
    clickMe()
  },[index])

  let printUserData = <h3 className='text-gray-400 text-sm absolute top-1/2 left-1/2 translate-x-1/2 translate-y+1/2'>Loading ......</h3>

  if (userData.length > 0) {
    printUserData = userData.map((elem , index) =>{
      return <div  key={index}>
        <a href={elem.url} target='_blank'>
          <div className='h-40 rounded-xl overflow-hidden w-44 bg-white'>
        <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
      </div>
      <h2 className='font-bold text-lg'>{elem.author}</h2>
        </a>

      </div>
    })

    
  }



  return (
    <div className='bg-black overflow-auto p-4 h-screen text-white'>

      <h1 className='fixed bg-red-600 text-4xl p-6'>{index}</h1>
     
    <div className='flex flex-wrap gap-2'>
      {printUserData}

    </div>
    <div className='flex justify-center items-center p-4 gap-6'>
      <button
      style={
        {opacity : index == 1 ? 0.5 : 1
      }
    }
      onClick={() => {
        console.log("Previous button")
        if (index>1) {
          setIndex(index - 1)
          setUserData([])
        }
      }}

       className='bg-amber-400 text-sm  text-black rounded px-4 py-2 cursor-pointer active:scale-95 font-semibold'>Previous</button>
       <h4>page {index}</h4>
      <button
      onClick={() => {
        console.log("Next button")
        setIndex(index + 1)
        setUserData([])
        
      }}
       className='bg-amber-400 text-sm text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95'>Next</button>
    </div>
    </div>
  )
}

export default App
