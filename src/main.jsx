import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Layout from './Layout'
//import SearchBar from './components/SearchBar'
//import MovieCards from './components/MovieCards'
import Favorites from './components/Favorites'
import MovieDetails from './components/MovieDetails'
import App from './App'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
    {
      path: "",
      element: <App />
    },
      {
        path: "favorites",
        element: <Favorites/>
      },
      {
        path: "movie/:id",
        element: <MovieDetails />
      }
    ]
  }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router ={router}/>
  </StrictMode>,
)
