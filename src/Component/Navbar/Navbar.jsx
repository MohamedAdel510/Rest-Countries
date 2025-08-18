import React from 'react'
import styles from './Navbar.module.css'
import { IoMoonOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';

export default function Navbar() {

  function handleDarkMode(){
    console.log('hello');
    document.documentElement.classList.toggle('dark');
  }


  return (
    <>
    <nav className='py-4 shadow-lg bg-white dark:bg-[#1c262e] fixed z-10 w-full dark:text-white'>
      <div className="w-11/12 m-auto flex justify-between items-center">
        <Link to='/' className='text-2xl font-bold'>Where in the world?</Link>
        
        
        <button className="flex items-center font-bold cursor-pointer" onClick={ handleDarkMode }>
          <IoMoonOutline /> 
          <span className='ms-1'>Dark Mode</span>
        </button>
      </div>
    </nav>
    </>
  )
}
