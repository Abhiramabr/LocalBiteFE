import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-solid-svg-icons";
import VendorHeader from "../components/VendorHeader";


const AddMeals = () => {

  const [mealData, setMealData] = useState({
    name: "",
    description: "",
    price: "",
    type: "",
    plan: "",
    image: null
  });

  const [preview, setPreview] = useState(null);



  const handleImage = (e) => {
    const file = e.target.files[0];
    setMealData({ ...mealData, image: file });

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  

  return (

    <>
    <VendorHeader/>

    <div className="bg-white min-h-screen py-12 px-6">

      <div className="max-w-2xl mx-auto bg-gray-50 p-8 rounded-xl shadow">

        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
          Add New Meal
        </h1>

        <form className="space-y-6">

          {/* Image Upload */}

          <div className="flex flex-col items-center">

            <label className="cursor-pointer border-2 border-dashed border-gray-300 rounded-lg w-full p-6 flex flex-col items-center justify-center hover:border-green-500 transition">

              {preview ? (
                <img
                  src={preview}
                  alt="preview"
                  className="h-40 object-cover rounded-lg"
                />
              ) : (
                <>
                  <FontAwesomeIcon
                    icon={faImage}
                    className="text-3xl text-gray-400 mb-2"
                  />
                  <p className="text-gray-500 text-sm">
                    Upload Food Image
                  </p>
                </>
              )}

              <input
                type="file"
                className="hidden"
                onChange={handleImage}
              />

            </label>

          </div>

          {/* Meal Name */}

          <div>
            <label className="text-sm font-medium text-gray-700">
              Meal Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Veg Lunch Combo"
              className="w-full border rounded-lg px-4 py-2 mt-1 outline-none focus:ring-2 focus:ring-green-500"
              
            />
          </div>

          {/* Description */}

          <div>
            <label className="text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              placeholder="Rice, sambar, vegetables and pickle"
              className="w-full border rounded-lg px-4 py-2 mt-1 outline-none focus:ring-2 focus:ring-green-500"
              
            />
          </div>

          {/* Price */}

          <div>
            <label className="text-sm font-medium text-gray-700">
              Price (₹)
            </label>

            <input
              type="number"
              name="price"
              placeholder="120"
              className="w-full border rounded-lg px-4 py-2 mt-1 outline-none focus:ring-2 focus:ring-green-500"
              
            />
          </div>

          {/* Meal Type */}

          <div>
            <label className="text-sm font-medium text-gray-700">
              Meal Type
            </label>

            <select
              name="type"
              className="w-full border rounded-lg px-4 py-2 mt-1 outline-none focus:ring-2 focus:ring-green-500"
              
            >
              <option value="">Select Type</option>
              <option value="Veg">Veg</option>
              <option value="Non-Veg">Non-Veg</option>
              <option value="Healthy">Healthy</option>
            </select>
          </div>

          {/* Subscription Plan */}

          <div>
            <label className="text-sm font-medium text-gray-700">
              Subscription Plan
            </label>

            <select
              name="plan"
              className="w-full border rounded-lg px-4 py-2 mt-1 outline-none focus:ring-2 focus:ring-green-500"
              
            >
              <option value="">Select Plan</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>

          {/* Submit Button */}

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Add Meal
          </button>

        </form>

      </div>

    </div>
    </>

  );
};

export default AddMeals;