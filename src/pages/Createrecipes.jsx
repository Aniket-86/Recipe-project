// in form we use useform to optimize form handling
import {useForm} from 'react-hook-form'
import {nanoid} from 'nanoid'
import { useContext } from 'react'
import { recipecontext } from '../Context/RecipeContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Createrecipes = () => {
    const {data,setdata} =useContext(recipecontext)
    const {register,handleSubmit,reset} = useForm()
    const navigate = useNavigate()
    const submitHandler =(recipe)=>{
        recipe.id = nanoid()
        const copydata  = [...data]
        copydata.push(recipe);
        setdata(copydata)
        localStorage.setItem('recipes', JSON.stringify(copydata))
        toast.success('new recipe created')
        reset()
        navigate('/recipe')
        
    }
  return (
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

        <textarea
        className='outline-none border-b-2 text-xxl px-2 py-1'
        {...register('ingredients')}
          placeholder='ingredients goes here'></textarea>

        <select
        className='outline-none border-b-2 text-xxl px-2 py-1'
        {...register('categories')}>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch"></option>
            <option value="Dinner">Dinner</option>
          </select>

        <textarea
        className='outline-none border-b-2 text-xl px-2 py-1'
        {...register('instruction')}
          placeholder='set of instructions'></textarea>
         
        <button className='bg-gray-700 px-3 py-1 w-[40%] text-center' >Save Recipe</button>
    </form>
  )
}

export default Createrecipes