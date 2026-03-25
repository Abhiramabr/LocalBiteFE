import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const mealsData = [
  {
    id: 1,
    name: "Veg Lunch Combo",
    description: "Rice, sambar, vegetables and pickle",
    price: 120,
    type: "Veg",
    plan: "Daily",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
  },
  {
    id: 3,
    name: "Healthy Breakfast",
    description: "Oats, fruits and boiled eggs",
    price: 1000,
    type: "Healthy",
    plan: "Weekly",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061"
  },
  {
    id: 4,
    name: "Fish Curry Meal",
    description: "Rice, fish curry and vegetables",
    price: 2000,
    type: "Non-Veg",
    plan: "Monthly",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
  }
];

const VendorMeals = () => {


  return (

   <>
   <Header/>

     <div className="bg-white min-h-screen py-12 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Vendor Name */}

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-8">
          Vendor Meals
        </h1>

        {/* Search Bar */}

        <div className="flex justify-center mb-12">

          <div className="flex items-center bg-gray-100 rounded-full px-5 py-3 w-full md:w-1/2 shadow-sm">

            <FontAwesomeIcon icon={faSearch} className="text-gray-400"/>

            <input
              type="text"
              placeholder="Search meals..."
              className="bg-transparent outline-none ml-3 flex-1 text-gray-700"
            
            />

          </div>

        </div>


        {/* Meals Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {mealsData.map((meal)=> (

            <div
              key={meal.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden border border-gray-100"
            >

              {/* Image */}

              <img
                src={meal.image}
                className="h-48 w-full object-cover"
              />

              {/* Card Body */}

              <div className="p-6">

                <h3 className="text-xl font-semibold text-gray-800">
                  {meal.name}
                </h3>

                <p className="text-gray-500 mt-1 text-sm">
                  {meal.description}
                </p>

                {/* Badge */}

                <div className="mt-3">

                  <span className={`px-3 py-1 text-xs rounded-full font-medium
                  ${meal.type==="Veg" ? "bg-green-100 text-green-700" :
                  meal.type==="Non-Veg" ? "bg-red-100 text-red-700" :
                  "bg-yellow-100 text-yellow-700"}`}>
                    {meal.type}
                  </span>{" "}

                  <span className={`px-3 py-1 text-xs rounded-full font-medium
      ${meal.plan==="Daily" ? "bg-orange-100 text-orange-700" :
      meal.plan==="Weekly" ? "bg-blue-100 text-blue-700" :
      "bg-purple-100 text-purple-700"}`}>
      {meal.plan} Plan
    </span>

                </div>

                {/* Price */}

                <p className="text-lg font-semibold text-gray-800 mt-3">
                  ₹{meal.price} 
                </p>

                {/* Subscribe Button */}

                <button className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition">
                  Subscribe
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

export default VendorMeals