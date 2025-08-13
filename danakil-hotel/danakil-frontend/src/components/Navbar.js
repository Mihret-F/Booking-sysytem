import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-yellow-600 cursor-pointer">
          Danakil Hotel
        </div>
        <ul className="flex space-x-8 text-gray-700 font-semibold">
          <li>
            <Link 
              to="/" 
              className="hover:text-yellow-600 transition duration-300"
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/book" 
              className="hover:text-yellow-600 transition duration-300"
            >
              Book
            </Link>
          </li>
          <li>
            <Link 
              to="/contact" 
              className="hover:text-yellow-600 transition duration-300"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
