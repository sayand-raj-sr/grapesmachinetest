import React, { useEffect, useState } from 'react'
import gpapeslogo from '../../src/assets/grapeslogo.png'
import qrcode from '../../src/assets/qrcode.png'
import { PreloginAPI, UserloginAPI } from '../services/AllAPIS'
import { useNavigate } from 'react-router-dom'
function Login() {
    const[phoneNumber,setPhoneNumber]=useState('')
    const[hospitalList,setHospitalList]=useState([])
    const[selectedhospitalID,setselectedHospitalid]=useState('')
    const[password,setPassword]=useState('')
    const navigate=useNavigate()
    useEffect(()=>{
         const displayHospital=async()=>{
        if(phoneNumber.length==10){
            try{
            const response=await PreloginAPI(phoneNumber)
             console.log(response);
            setHospitalList(response.data.Hospital)            
            }
            catch(err){
                console.log(err);
            }
           }
            
        }
        displayHospital()
    },[phoneNumber])

    const Userlogin=async(e)=>{
      e.preventDefault()
      const formData={
        phoneNumber,
        selectedhospitalID,
        password
       }
      console.log(formData);
    try{
       const response=await UserloginAPI(formData)
       console.log(response);
       navigate('/dashboard')
     }
     catch(err){
      console.log(err);
     }
    }
  return (
    <>
      <div className='bg-purple-50 min-h-screen flex items-center justify-center'>
       <div className="flex flex-col md:flex-row bg-purple-50 p-8 w-full">
        <div className="w-full md:w-1/2 flex flex-col  justify-center items-center">
        <img src={gpapeslogo} alt="" width={'260px'} className='mb-6' />
        <p className='text-xl text-gray-500 mb-6'>Welcome, to Grapes HMS</p>
        <img src="https://png.pngtree.com/png-vector/20220609/ourmid/pngtree-medical-stethoscope-stock-vector-illustration-isolated-on-white-background-png-image_4835765.png" className='ml-40' alt="" />
        <p className='text-lg text-gray-400 mt-5 shadow w-75 text-center h-10'>Grapes IDMR</p>
        </div>
        <div className="w-full md:w-1/3 pl-8 rounded-xl  bg-gradient-to-br from-blue-200 to-blue-400">
        <h2 className='text-3xl font-semibold text-purple-600 mb-4 mt-10 '>Login</h2>
        <form action="" onSubmit={Userlogin}>
            <div className="space-y-4 space-x-3">
             <div>
                <label htmlFor="mobile" className='text-sm text-gray-700'>Mobile Number</label>
                <input onChange={(e)=>setPhoneNumber(e.target.value)} type="text" id='mobile' placeholder='Enter mobile number' className='w-full p-3 border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 '/>
            </div> 
             <div>
                <label htmlFor="organization" className='text-sm text-gray-700'>Select Hospital</label>
                <select  onChange={(e)=>setselectedHospitalid(e.target.value)} name="" id="hospital"  className='w-full p-3 border-gray-300 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500'>
                    <option  value="">Select a hospital</option>
                    {
                        hospitalList.map((hospital)=>(
                            <option key={hospital.hospital_id} value={hospital.hospital_id}>{hospital.hospital_name}</option>
                        ))
                    }
                </select>
           </div> 
             <div>
                <label htmlFor="password" className='text-sm text-gray-700'>password</label>
                <input onChange={(e)=>setPassword(e.target.value)} type="password" id='password' placeholder='Enter password' className='w-full p-3 border-gray-300 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500'/>
            </div> 
            </div>
            <button type='submit' className='bg-purple-600 mt-5 rounded-md p-2 w-20 flex justify-center ml-46 text-white font-bold'>
                Log In
            </button>
            <p className='text-center text-white text-sm mt-2'>Or Login with QR Code</p>
            <img src={qrcode} alt="" />
        </form>
        
        </div>
        
       </div>
      </div>
    </>
  )
}

export default Login
