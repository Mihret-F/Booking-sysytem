import React from 'react';
import Hero from '../components/Hero';
//import logo from '../../public/logo.png'; // Adjust the path as necessary
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar with logo */}
      <header className="flex items-center p-4 bg-white shadow-md">
        <img 
          src="/logo.png"
          alt="Danakil Hotel Logo" 
          className="h-20 w-20 w-auto"
        />
        <h1 className="ml-4 text-2xl font-bold text-gray-800">Danakil Hotel</h1>
      </header>

      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[600px]">
        <img
          src="/image1.jpg"  // Place a hero image in public folder
          alt="Danakil Hotel View"
          className="object-cover w-full h-full brightness-90"
        />
        <video 
          className="absolute top-0 left-0 w-full h-full object-cover opacity-60"
          autoPlay
          muted
          loop
          playsInline
          src="/hero-video.mp4" // Place hero video in public folder
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4 bg-black bg-opacity-40">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Experience Luxury & Comfort</h2>
          <p className="text-lg md:text-2xl max-w-2xl drop-shadow-lg mb-6">
            Welcome to Danakil Hotel — your perfect getaway in Ethiopia.
          </p>
          <button className="px-6 py-3 bg-yellow-500 rounded-md font-semibold hover:bg-yellow-600 transition">
            Book Now
          </button>
        </div>
      </section>

      {/* Rest of the Homepage */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        <h3 className="text-3xl font-semibold mb-6 text-gray-900">Why Choose Danakil Hotel?</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          We offer top-tier services, comfortable rooms, and amazing experiences tailored just for you.
        </p>
        {/* You can add more sections here */}
      </main>

      {/* Optionally include your Hero component here */}
      <Hero />
    </div>
  );
}
