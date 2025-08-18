import React from 'react';
import styles from './Layout.module.css';
import { Outlet } from 'react-router-dom';
import Navbar from './../Navbar/Navbar';


export default function Layout() {
  return (
    <>
        <Navbar/>

        <div className=" bg-[#f1f1f1]  dark:bg-[#222e37] dark:text-white min-h-screen ">
          <Outlet/>
        </div>



    </>
  )
}
