import React from "react";

function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className=" flex items-center">
           
            <a href="/" className="ml-3 text-2xl font-semibold text-blue-900 tracking-tight select-none hover:underline focus:outline-none">
              Student Management System
            </a>
          </div>
        </div>

        
        <div className="flex items-center">
        <a
          href="/student"
          className="ml-6 text-blue-700 hover:text-blue-900 transition-colors font-medium text-lg"
        >
          Student
        </a>
        
		  <svg
              className="h-10 w-10 text-blue-600 bg-blue-50 rounded-full p-2 border border-blue-100 shadow"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <circle cx={12} cy={8} r={4} stroke="currentColor" strokeWidth={2} />
              <path
                stroke="currentColor"
                strokeWidth={2}
                d="M4 20c0-3.3137 3.134-6 7-6s7 2.6863 7 6"
              />
            </svg>

       

         
        </div>
      </div>
    </nav>
  );
}

export default Navbar;