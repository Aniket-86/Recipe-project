import React from 'react'
import Mainroutes from './routes/Mainroutes'
import Navbar from './Components/Navbar'
const App = () => {
  return (
    <div className=' w-screen h-screen  text-white font-thin bg-gray-800 px-24 py-10'>
      <Navbar/>
    <Mainroutes/>
    
    </div>
  )
}

export default App