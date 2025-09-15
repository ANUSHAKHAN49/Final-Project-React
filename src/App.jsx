import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {createBrowserRouter,RouterProvider} from "react-router"
import Login from './pages/Login'
import GeneralDashboard from './pages/GeneralDashboard'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'

function App() {
  const router = createBrowserRouter ([
    {
      path:'/',
      element :<Login/>
    },
    {
      path:'/general',
      element:<GeneralDashboard/>
    },
    {
      path:'/student',
      element:<StudentDashboard/>
    },
    {
      path:'/teacher',
      element:<TeacherDashboard/>
    },
  ])

  return (
    <>
     <RouterProvider router={router}/>
    </>
  )
}

export default App