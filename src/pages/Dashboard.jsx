import React from 'react'
import Sidebar from '../Components/Sidebar'

function Dashboard() {
  return (
    <>
      <div className='grid grid-cols-12 gap-4'>
          <div className='col-span-2'>
            <Sidebar/>
          </div>
          <div className='col-span-10 p-6'>
            <div className='grid grid-cols-3 gap-6 mb-6'>
             <div className=' bg-gradient-to-b from-purple-600 to-blue-400 text-white p-6 rounded-md shadow-md'> 
             <h3 className='text-lg text-center'>Out Patients</h3>
             <p className='text-xl text-center font-bold'>100</p>
           </div>
             <div className=' bg-gradient-to-b from-purple-600 to-blue-400 text-white p-6 rounded-md shadow-md'> 
             <h3 className='text-xl text-center font-bold'>In Patients</h3>
             <p className='text-xl text-center font-bold'>20</p>
           </div>
             <div className=' bg-gradient-to-b from-purple-600 to-blue-400 text-white p-6 rounded-md shadow-md'> 
             <h3 className='text-xl text-center font-bold'>Surgeries</h3>
             <p className='text-xl text-center font-bold'>30</p>
           </div>
            </div>
           <div className="flex gap-6">
          <div className="w-1/2 bg-purple-50 shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Graph</h2>
            <div className="h-40 flex items-center justify-center text-gray-400">
             <img src="https://www.pngmart.com/files/7/Graph-PNG-Image.png" style={{height:"250px"}} alt="" />
            </div>
          </div>

            <div className="w-1/2 bg-purple-50 shadow-md rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Upcoming Meetings</h2>
              <div className="h-40 flex items-center justify-start text-gray-800">
                 <ul className='mt-4'>
                <li>10:00 AM - Surgery Review</li>
                <li>01:00 PM - Patient Consultation</li>
                <li>04:00 PM - Staff Meeting</li>
              </ul>
              </div>
            </div>
          </div>
            <div className=" bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Doctor Info</h2>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
              <div>
                <p className="font-medium">Dr.albert</p>
                <p className="text-sm text-gray-500">Cardiologist</p>
                <p className="text-sm text-green-600">Available</p>
              </div>
            </div>
          </div>
          </div>
      </div>
    </>
  )
}

export default Dashboard

