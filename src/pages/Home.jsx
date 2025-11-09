
import { useEffect } from 'react'
import axios from '../utils/axios'

const Home = () => {

  const getproducts = async()=>{
    try{
     const {data} = await axios.get('/products')
     console.log(data)

     // doing it with fetch
    //  const strdata = await fetch('https://fakestoreapi.com/products')
    //  const jsondata = await strdata.json()
    //  console.log(jsondata)
    }
    catch(error){
    console.log(error)
    }
  }

 useEffect(()=>{
  console.log('Home.jsx Mounted')
  getproducts()
  return ()=>{
    console.log('Home.jsx Unmounted')
  }
 })

  return (
    <div>
      <h1>Home</h1>
      <button onClick={getproducts} className='bg-white px-4 py-2 text-black mt-5 rounded-2xl'>Get Products</button>
    </div>
  )
}

export default Home
