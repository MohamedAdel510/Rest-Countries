import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Component/Layout/Layout';
import Home from './Component/Home/Home';
import Countrie from './Component/Home/Home';
import Notfound from './Component/Notfound/Notfound';
import CountryDetails from './Component/CountryDetails/CountryDetails';


const router = createBrowserRouter([
  {paht: "", element: <Layout/>, children: [
    {index: true, element: <Home/>},
    {path: "home", element: <Home/>},
    {path: 'countryDetails/:name', element: <CountryDetails/>},
    {path: '*', element: <Notfound/>}
  ]}
])

function App() {

  return (
    <>
        <RouterProvider router = {router}/>
    </>
  )
}

export default App
