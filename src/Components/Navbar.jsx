import React from 'react'
import { NavLink } from 'react-router-dom'
// NavLink works like anchor tag

const Navbar = () => {
  return (
   <div className='flex justify-center items-center gap-x-10 text-2xl mb-8'>
    <NavLink to={'/'} className={(e)=> e.isActive ? 'text-red-400': 'text-white'}>Home</NavLink>
    <NavLink to={'/about'}  className={(e)=> e.isActive ? 'text-red-400': 'text-white'}>About</NavLink>
    <NavLink to={'/recipe'}  className={(e)=> e.isActive ? 'text-red-400': 'text-white'}>Recipes</NavLink>
    <NavLink to={'/createrecipe'}  className= {` bg-gray-900 px-4 py-2 rounded-md ${(e)=> e.isActive ? 'text-red-400': 'text-white'}`}>CreateRecipes</NavLink>
    <NavLink to={'/fav'}  className= {` ${(e)=> e.isActive ? 'text-red-400': 'text-white'}`}>Favourite</NavLink>
   </div>
  )
}

export default Navbar