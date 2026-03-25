import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faSearch, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import Footer from "../../components/Footer";
import Header from "../../components/Header";

const vendorsData = [
  {
    id: 1,
    name: "Mamma's Kitchen",
    cuisine: "Kerala",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
  },
  {
    id: 2,
    name: "Green Spoon Catering",
    cuisine: "Healthy",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
  },
  {
    id: 3,
    name: "Village Flavors",
    cuisine: "Homestyle",
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2"
  }
];

const Vendors = () => {

  

  return (

    <>

    <Header/>
    
    <div className="bg-white min-h-screen py-12 px-6">

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}

        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">
          Find Local Vendors
        </h1>


        {/* SEARCH + LOCATION */}

        <div className="flex justify-center mb-12">

  <div className="flex items-center bg-gray-100 rounded-full pl-4 pr-1 py-1 w-full md:w-2/3 shadow-sm">

    {/* Search Icon */}
    <FontAwesomeIcon icon={faSearch} className="text-gray-400" />

    {/* Input */}
    <input
      type="text"
      placeholder="Search vendors..."
      className="bg-transparent outline-none ml-3 flex-1 text-gray-700 py-2"
    />

    {/* Location Button */}
    <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-full text-sm font-medium transition">
      <FontAwesomeIcon icon={faLocationDot} />
      <span className="hidden md:inline">Use My Location</span>
    </button>

  </div>

</div>

        {/* VENDOR GRID */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {vendorsData.map((vendor)=> (

            <div
              key={vendor.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden border border-gray-100"
            >

              {/* IMAGE */}

              <img
                src={vendor.image}
                className="h-48 w-full object-cover"
              />


              {/* CARD BODY */}

              <div className="p-6">

                <h3 className="text-xl font-semibold text-gray-800">
                  {vendor.name}
                </h3>

                <p className="text-gray-500 mt-1">
                  Cuisine: {vendor.cuisine}
                </p>


                

                <div className="flex gap-1 text-yellow-400 mt-2">

                  <FontAwesomeIcon icon={faStar}/>
                  <FontAwesomeIcon icon={faStar}/>
                  <FontAwesomeIcon icon={faStar}/>
                  <FontAwesomeIcon icon={faStar}/>

                </div>


                {/* BUTTON */}

                <button
                  className="w-full mt-5 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition"
                >
                  View Meals
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

    <Footer/>
    </>

  )
}

export default Vendors