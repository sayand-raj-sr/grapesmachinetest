import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome } from "react-icons/fa";
import { FaUserDoctor } from "react-icons/fa6";
import { SlCalender } from "react-icons/sl";
import { IoSettingsOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import { FaHospital } from "react-icons/fa";

function Sidebar() {
  return (
    <>
        
     <div className="w-64 h-screen bg-gradient-to-b from-purple-600 to-blue-400 text-white p-5 rounded-r-2xl shadow-lg"> 
      

      <h3 className="text-2xl font-bold text-center mb-8">Hospital Dashboard</h3>
      <ul className='space-y-8'>
         <li className='flex items-center text-lg space-x-2 hover:text-blue-800'>
            <FaHome />
            <span>Overview</span>
         </li>
          <li className='flex items-center  text-lg space-x-2 hover:text-blue-800'>
             <CiUser />
             <span>Patients</span>
         </li>
         <li className='flex items-center  text-lg space-x-2 hover:text-blue-800'>
           <FaUserDoctor />
            <span>Doctord</span>
         </li>
         <li className='flex items-center  text-lg space-x-2 hover:text-blue-800'>
            <SlCalender />
            <span>Calender</span>
         </li>
          <li className='flex items-center  text-lg space-x-2 hover:text-blue-800'>
            <IoSettingsOutline />
            <span>Settigs</span>
         </li>
        </ul>
      </div>
    </>
  )
}

export default Sidebar
