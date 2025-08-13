import React from 'react';
const images = [
  {
    src: '/image/image1.png',
    alt: 'Danakil Hotel Entrance',
    title: 'Grand Entrance',
    description: 'Welcome to the magnificent entrance of Danakil Hotel — elegant and inviting.',
  },
  {
    src: '/image/image2.png',
    alt: 'Parking Area',
    title: 'Spacious Parking',
    description: 'Safe and ample parking space available 24/7 for your convenience.',
  },
  {
   src:"/image/image3.png",
    alt: 'Hotel Bar',
    title: 'Elegant Bar',
    description: 'Relax and enjoy a variety of drinks in our stylish and cozy bar.',
  },
  {
    src: '/image/image4.png',
    alt: 'Hotel Cafeteria',
    title: 'Diverse Cafeteria',
    description: 'Taste delicious meals from diverse cuisines at our cafeteria.',
  },
  {
    src: '/image/image5.png',
    alt: 'Hotel Hall',
    title: 'Grand Hall',
    description: 'Host your events in our spacious and beautifully decorated hall.',
  },
  {
    src: '/image/image6.png',
    alt: 'Hotel Hall',
    title: 'Grand Hall',
    description: 'Host your events in our spacious and beautifully decorated hall.',
  },
];

export default function Hero() {
  return (
    <section className="max-w-4xl mx-auto my-10 px-4">
      {images.map(({ src, alt, title, description }, index) => (
        <div
          key={index}
          className="mb-10 border rounded-lg shadow-lg overflow-hidden"
        >
          <img
            src={src}
            alt={alt}
            className="w-full h-64 object-cover"
          />
          <div className="p-4 bg-white">
            <h3 className="text-2xl font-semibold mb-2 text-yellow-600">{title}</h3>
            <p className="mb-4 text-gray-700">{description}</p>
            <button
              className="px-4 py-2 bg-yellow-500 text-white font-semibold rounded hover:bg-yellow-600 transition"
              onClick={() => alert(`Viewing details for: ${title}`)}
            >
              View Details
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
