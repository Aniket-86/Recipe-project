import React from 'react'
import { Link } from 'react-router-dom'

const Recipecard = (props) => {
    const {id,image,description,inst,ingr,title,chef} = props.recipe
  return (
  <div className='w-80 '>
     <Link to={`/recipe/detail/${id}`} className="w-20 h-20 p-10" >
   <img className='w-40 h-30 border-2 border-blue-400 ' src={props.recipe.image} alt="" />
   <h1 className=' font-bold  text-xl text-white'>{props.recipe.title}</h1>
   <h1 className='text-red-400 text-xl'> {props.recipe.chef}</h1>
  <p>
    {description.slice(0,40)}...{''}
    <small className='text-blue-400'>more</small>
  </p>
   </Link>
  </div>
  )
}

export default Recipecard