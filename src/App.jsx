import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color,setColor] = useState("olive")
  return (
      <div className='w-full h-screen duration-1000'  style= {{backgroundColor:color}}>
        <div className='fixed flex flex-wrap justify-center bottom-12  inset-x-0  px-20 py-4' >
  <div className='flex flex-wrap justify-center bg-white rounded-3xl px-3  py-2 gap-3 shadow-lg'>
     <button onClick={()=>setColor('crimson')} className='outline-none px-4 py-1  rounded-full  text-white shadow-lg '   style={{backgroundColor:"crimson"}}>Crimson</button>
      <button   onClick={()=>setColor('royalblue')} className='outline-none px-4 py-1  rounded-full  text-white shadow-lg '   style={{backgroundColor:"royalblue"}}>Royalblue</button>
       <button  onClick={()=>setColor('green')}className='outline-none px-4 py-1  rounded-full  text-white shadow-lg '   style={{backgroundColor:"green"}}>green</button>
        <button  onClick={()=>setColor('pink')}className='outline-none px-4 py-1  rounded-full  text-white shadow-lg '   style={{backgroundColor:"pink"}}>Pink</button>
         <button  onClick={()=>setColor('black')}className='outline-none px-4 py-1  rounded-full  text-white shadow-lg '   style={{backgroundColor:"black"}}>Black</button>
     </div>
     </div>
       
      </div>
  )
}

export default App


{/* <div className='fixed flex flex-wrap justify-center bottom-12  inset-x-0  px-2' >
 
     </div> */}