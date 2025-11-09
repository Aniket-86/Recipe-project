import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import './index.css'
import App from './App.jsx'
import RecipeContext from './Context/RecipeContext.jsx'

// ToastContainer - to send notifications
// BrowserRouter -  for enable routing
createRoot(document.getElementById('root')).render(
<RecipeContext>
   <BrowserRouter> 
 <App/>
 <ToastContainer/> 
 </BrowserRouter>
</RecipeContext>
)
