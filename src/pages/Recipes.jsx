import React, { useContext } from 'react'
import { recipecontext } from '../Context/RecipeContext'
import Recipecard from '../Components/Recipecard'

const Recipes = () => {
  const {data} = useContext(recipecontext)

  const renderrecipes = data.map((recipe)=>{
    return  <Recipecard key={recipe.id}  recipe ={recipe} />
})
  return (
    <div className='flex flex-wrap'>{renderrecipes}</div>
  )
}

export default Recipes