import React from 'react'
import Navbar from '../components_lite/Navbar'

const Creator = () => {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">
          
          {/* Image Section */}
          <div className="flex justify-center">
            <div className="w-80 h-80 bg-gray-200 rounded-xl shadow-md flex items-center justify-center">
              <p className="text-gray-400 text-lg">Image Coming Soon</p>
            </div>
          </div>

          {/* Text Section */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Mayur Borse</h2>
            <h3 className="text-xl text-blue-600 font-semibold mb-4">MERN Stack Developer</h3>
            
            <p className="text-gray-600 leading-relaxed text-lg">
              Hello! I’m <span className="font-semibold text-gray-800">Mayur Borse</span>, a passionate MERN Stack Developer focused on 
              creating modern and user-friendly web applications.  
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mt-3">
              I have developed a complete <span className="font-semibold text-gray-800">Job Portal</span> project using the MERN stack — 
              integrating features like user authentication, CRUD operations, and secure data management with 
              <span className="font-semibold text-gray-800"> MongoDB (Mongoose)</span>.  
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mt-3">
              My goal is to build efficient, scalable, and visually appealing web applications that make a difference.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Creator
