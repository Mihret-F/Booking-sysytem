import React, { useState } from "react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    roomType: "Deluxe Suite",
    checkIn: "",
    checkOut: "",
    adults: 1,
    children: 0,
    fydaId: null,
  });

  const [showMore, setShowMore] = useState(false);

  const roomDetails = {
    "Deluxe Suite": {
      price: 120,
      img:"../../image/image3.png",
      description:
        "A spacious suite with king-size bed, private balcony, and a panoramic view of the city.",
    },
    "Standard Room": {
      price: 80,
      img: "../../image/image2",
      description:
        "A comfortable room with modern amenities, perfect for budget-friendly stays.",
    },
    "Family Room": {
      price: 150,
      img: "../../image/image1",
      description:
        "Ideal for families, includes two bedrooms and a living area with cozy decor.",
    },
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking data:", formData);
    alert("Booking submitted successfully!");
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-xl shadow-lg mt-6">
      {/* Room Image */}
      <img
        src={roomDetails[formData.roomType].img}
        alt={formData.roomType}
        className="w-full h-56 object-cover rounded-lg mb-4"
      />

      {/* Room Info */}
      <div className="mb-4">
        <h2 className="text-2xl font-bold">{formData.roomType}</h2>
        <p className="text-lg text-green-600 font-semibold">
          ${roomDetails[formData.roomType].price} / night
        </p>
        {showMore && (
          <p className="mt-2 text-gray-600">
            {roomDetails[formData.roomType].description}
          </p>
        )}
        <button
          type="button"
          className="text-blue-500 mt-1 hover:underline"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "View Less" : "View More"}
        </button>
      </div>

      {/* Booking Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Room Type Selection */}
        <label className="block">
          <span className="text-gray-700 font-medium">Room Type</span>
          <select
            name="roomType"
            value={formData.roomType}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 mt-1"
          >
            {Object.keys(roomDetails).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-gray-700 font-medium">Check-in</span>
          <input
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2 mt-1"
          />
        </label>

        <label className="block">
          <span className="text-gray-700 font-medium">Check-out</span>
          <input
            type="date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2 mt-1"
          />
        </label>

        <label className="block">
          <span className="text-gray-700 font-medium">Adults</span>
          <input
            type="number"
            name="adults"
            min="1"
            value={formData.adults}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2 mt-1"
          />
        </label>

        <label className="block">
          <span className="text-gray-700 font-medium">Children</span>
          <input
            type="number"
            name="children"
            min="0"
            value={formData.children}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 mt-1"
          />
        </label>

        <label className="block">
          <span className="text-gray-700 font-medium">Upload Fyda ID</span>
          <input
            type="file"
            name="fydaId"
            accept="image/*,.pdf"
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2 mt-1"
          />
        </label>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Book Now
        </button>
      </form>
    </div>
  );
}
