import React from 'react'
import Recipecard from '../Components/Recipecard'
const Fav = () => {
   // if fav is null then don't return null instead give an empty array
  const favourite = JSON.parse(localStorage.getItem('fav')) || []
 
   const renderrecipes = favourite.map((recipe)=>{
     return  <Recipecard key={recipe.id}  recipe ={recipe} />
 })
   return (
     <div className='flex flex-wrap'>{favourite.length > 0 ? renderrecipes: 'no fav found'}</div>
   )
}

export default Fav