import { createContext, useEffect } from 'react'
import { useState } from 'react'

 export const recipecontext = createContext(null)

const RecipeContext = (props) => {
    const [data,setdata] = useState([
      {
        id:1,
        title:'Rajma Chawal',
        description:'this is a traditional dish of india and love by almost every indian it is very rich in protein and tasts very well and has a same shape that as of a liver in a human body',
        ingredients:'rice,rajma,salt,mix masalas, etc',
        instruction:'set of instructions',
        image: ' https://media.istockphoto.com/id/669635320/photo/kidney-bean-curry-or-rajma-or-rajmah-chawal-and-roti-typical-north-indian-main-course.jpg?s=1024x1024&w=is&k=20&c=r8wqb3gkZS9CQvTdboDipW8r_Hms67u-qHHRE0L7Mn8=',
        chef:'sujal sirohi'
      }
    ])
    
// it will only run when the component gets rendered and when we refresh the website.
    useEffect(()=>{
              setdata(JSON.parse( localStorage.getItem('recipes')) || [])
    },[])

  return (
    <recipecontext.Provider value={{data,setdata}}>{props.children}</recipecontext.Provider>
  )
}

export default RecipeContext