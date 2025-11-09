import React, { use, useContext,useState,usestate } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { recipecontext } from '../Context/RecipeContext'
import { set, useForm } from 'react-hook-form'
import {toast} from 'react-toastify'
import { useEffect } from 'react'
const Singlerecipe = () => {
    const navigate = useNavigate()
    const params = useParams()
    const {data,setdata} = useContext(recipecontext)
    const recipe = data.find(recipe=>params.id == recipe.id)
    const {register,handleSubmit,reset} = useForm({defaultValues:{
      title:recipe.title,
      chef:recipe.chef,
      image:recipe.image,
      description:recipe.description,
      ingredients:recipe.ingredients,
      category:recipe.category
    }})
    const submitHandler =(recipe)=>{
      const index = data.findIndex(recipe => params.id == recipe.id)
      let copydata = [...data]
      // updating a particular object in an array
      copydata[index] ={...copydata[index],...recipe}
      setdata(copydata)
      localStorage.setItem('recipes',JSON.stringify(copydata))
      toast.success('recipe updated')
    }
    const deleteHandler =()=>{
      const filter = data.filter((r) => r.id != params.id)
      setdata(filter)
      localStorage.setItem('recipes' , JSON.stringify(filter))
      toast.success('recipe deleted')
      navigate('/recipe')
    }
    const [favourite, setfavourite] = useState([])
  useEffect(() => {
  try {
    const favData = JSON.parse(localStorage.getItem('fav'));
    setfavourite(Array.isArray(favData) ? favData : []);
  } catch {
    setfavourite([]);
  }
}, []);


const favHandler =()=>{
  // adding object to favourite array
  const updatedFav = [...favourite, recipe];
  setfavourite(updatedFav);
 
  localStorage.setItem('fav', JSON.stringify(updatedFav))
}
const unfavHandler =()=>{
  const filter = favourite.filter((f) =>f.id != recipe.id)
  setfavourite(filter);
  localStorage.setItem('fav',JSON.stringify(filter))
}
console.log(favourite)
    
  return (
    <div className='w-full  flex '>
        <div className=' relative left w-1/2'>
        <h1 className='text-5xl font-black my-5' >{recipe.title}</h1>
       { favourite.find((f)=> f.id == recipe.id) ? <i onClick={unfavHandler} className="absolute right-50 top-8 text-3xl text-red-500 ri-heart-fill"></i> : <i onClick={favHandler} className=" absolute right-50 top-8 text-3xl ri-heart-line"></i>
        }
        
        
        <img className='w-100' src={recipe.image} alt="" />
        </div>
        <div className='right w-1/2'>
             <form onSubmit={handleSubmit(submitHandler)}
     className='flex flex-col w-[30%] gap-10' >
        <input
      
        className='outline-none border-b-2 text-xl px-2 py-1'
        {...register('title')}
         type="text" placeholder='Recipe Title' />

        <input
        
        className='outline-none border-b-2 text2xl px-2 py-1'
        {...register('image')}
         type="url" 
         placeholder='enter image url' />

        <input
    
        className='outline-none border-b-2 text2xl px-2 py-1'
        {...register('chef')}
         type="text" 
         placeholder='chef name' />

        <textarea
       
        className='outline-none border-b-2 text-xl px-2 py-1'
        {...register('description')}
          placeholder='start from here'></textarea>

        <input
        
        className='outline-none border-b-2 text-xxl px-2 py-1'
        {...register('ingredients')}
          placeholder='ingredients goes here'/>

        <select
      
        className='outline-none border-b-2 text-xxl px-2 py-1'
        {...register('categories')}>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch"></option>
            <option value="Dinner">Dinner</option>
          </select>

        
         
       <div className='flex gap-8'>
         <button className='bg-blue-700 px-3 py-1 w-full text-center font-semibold' >Update Recipe</button> 
         <button onClick={deleteHandler} className='bg-red-700 px-3 py-1 w-full text-center font-semibold' >Delete Recipe</button>
       </div>
    </form>
        </div>
    </div>
  )
}

export default Singlerecipe