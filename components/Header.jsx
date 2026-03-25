import { faHamburger } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 md:px-6 md:py-4 shadow-sm">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo with green theme */}
        <div className="text-2xl font-bold text-green-600"><Link to={'/'}>Local Bites</Link></div>

        {/* Desktop Navigation (hidden on mobile) */}
        <nav className="hidden md:flex items-center space-x-6 text-gray-700 font-medium">
          <Link to={"/vendors"} className="hover:text-orange-500 transition">
            Find Meals
          </Link>
          {/* <Link to={"/addmeals"} className="hover:text-orange-500 transition">
            Vendor Hub
          </Link> */}
          <Link to={""} className="hover:text-orange-500 transition">
            How it Works
          </Link>
          <Link to={""} className="hover:text-orange-500 transition">
            Pricing
          </Link>
          <Link to={""} className="hover:text-orange-500 transition">
            Support
          </Link>
        </nav>

        {/* Desktop Auth Buttons (hidden on mobile) */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            to={"/login"}
            className="text-gray-700 hover:text-green-600 font-medium transition"
          >
            Log in
          </Link>
          <Link
            to={"/register"}
            className="bg-orange-500 text-white px-4 py-2 rounded-full font-medium hover:bg-orange-600 transition"
          >
            Sign up
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 focus:outline-none"
        >
          <FontAwesomeIcon
            className="text-3xl text-orange-500"
            icon={faHamburger}
          />
        </button>
      </div>

      {/* Mobile Menu (shown when hamburger is clicked) */}
      <div
        className={`md:hidden mt-4 space-y-2 transform transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-96 opacity-100 pb-4"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <Link
          to={""}
          className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 rounded transition"
        >
          Find Meals
        </Link>

        <Link
          to={""}
          className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 rounded transition"
        >
          Vendor Hub
        </Link>

        <Link
          to={""}
          className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 rounded transition"
        >
          How it Works
        </Link>

        <Link
          to={""}
          className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 rounded transition"
        >
          Pricing
        </Link>

        <Link
          to={""}
          className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 rounded transition"
        >
          Support
        </Link>

        <div className="border-t border-gray-200 my-2"></div>

        <Link
          to={"/login"}
          className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600 rounded transition"
        >
          Log in
        </Link>

        <Link
          to={"/register"}
          className="block px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition"
        >
          Sign up
        </Link>
      </div>
    </header>
  );
};

export default Header;
