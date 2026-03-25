import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const VendorHeader = () => {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm px-4 py-3 md:px-6 md:py-4">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-green-600">
          LocalBite Vendor
        </h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

          <Link
            to="/vendordashboard"
            className="hover:text-green-600 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/addmeals"
            className="hover:text-green-600 transition"
          >
            Add Meal
          </Link>

          <Link
            to="/vendor/subscribers"
            className="hover:text-green-600 transition"
          >
            Subscribers
          </Link>

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition">
            Logout
          </button>

        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700 text-xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FontAwesomeIcon icon={faBars} />
        </button>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-gray-700 font-medium">

          <Link
            to="/vendordashboard"
            className="hover:text-green-600"
          >
            Dashboard
          </Link>

          <Link
            to="/addmeals"
            className="hover:text-green-600"
          >
            Add Meal
          </Link>

          <Link
            to="/vendor/subscribers"
            className="hover:text-green-600"
          >
            Subscribers
          </Link>

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold w-fit">
            Logout
          </button>

        </div>
      )}

    </header>
  );
};

export default VendorHeader;