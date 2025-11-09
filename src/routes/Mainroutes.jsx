import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Recipes from '../pages/Recipes'
import About from '../pages/About'
import Home from '../pages/Home'
import Createrecipes from '../pages/Createrecipes'
import Singlerecipe from '../pages/Singlerecipe'
import PageNotFound from '../pages/PageNotFound'
import Fav from '../pages/Fav'
// creating routes in mainroutes
const Mainroutes = () => {
  return (
   <Routes>
     < Route path ='/' element = {<Home/> }/>
     < Route path ='/about' element = {<About/> }/>
     < Route path ='/recipe' element = {<Recipes/> }/>
     < Route path = '/createrecipe' element = {<Createrecipes/>}/>
     < Route path = '/recipe/detail/:id' element={<Singlerecipe/>}/>
     <Route path = '*' element={<PageNotFound/>} />
     <Route path = '/fav' element = {<Fav/>} />
   </Routes>
  )
}

export default Mainroutes