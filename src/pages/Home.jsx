import React from "react";
import Header from "../../components/Header";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faCreditCard,
  faLocationDot,
  faSearch,
  faStar,
  faUserPlus,
  faUsers,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

const vendors = [
  {
    name: "Mamma's Kitchen",
    cuisine: "Cuisine: Tapan",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  },
  {
    name: "Green Spoon Catering",
    cuisine: "Cuisine: Papentera",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
  },
  {
    name: "Spice Corner",
    cuisine: "Cuisine: Seasidefood",
    image: "https://images.unsplash.com/photo-1578935149228-66b184c83e69?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2VhJTIwZm9vZHxlbnwwfHwwfHx8MA%3D%3D",
  },
];

const Home = () => {
  return (
    <>
      <Header />

      <div className="bg-white min-h-screen">
        
        <section className="text-center px-6 py-12 max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800">
            Discover the Taste of Your Community,
            <br /> One Meal at a Time.
          </h1>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Connect with local food vendors offering delicious, customized meal
            plans delivered right to your door.
          </p>

          
          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            <Link to={'/vendors'} className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold shadow">
              Find Local Meals
            </Link>

            <Link to={'/register'} className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-semibold shadow">
              Become a Vendor
            </Link>
          </div>

          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-10">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              className="h-40 w-full object-cover rounded"
            />
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
              className="h-40 w-full object-cover rounded"
            />
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              className="h-40 w-full object-cover rounded"
            />
            <img
              src="https://images.unsplash.com/photo-1551218808-94e220e084d2"
              className="h-40 w-full object-cover rounded"
            />
          </div>

          
          <div className="flex justify-center mt-6">
            <div className="flex items-center border rounded-full shadow w-full md:w-2/3 bg-white overflow-hidden">
              <input
                type="text"
                placeholder="Enter your delivery address"
                className="flex px-4 py-3 outline-none w-full"
              />

              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3">
                <FontAwesomeIcon icon={faSearch} />
              </button>
            </div>
          </div>
        </section>

       
        <section className="bg-gray-50 py-12 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
              For Buyers: Your Daily, Weekly, Monthly Meals
            </h2>

           
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {vendors.map((vendor, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition"
                >
                  <img
                    src={vendor.image}
                    className="h-48 w-full object-cover rounded-t-lg"
                  />

                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{vendor.name}</h3>

                    <p className="text-gray-500 text-sm mt-1">
                      {vendor.cuisine}
                    </p>

                    
                    <div className="text-yellow-400 mt-2 space-x-1">
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                      <FontAwesomeIcon icon={faStar} />
                    </div>

                    <button className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded">
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        
        <section className="py-14 px-6 bg-white">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-10">
              For Vendors: Grow Your Business Locally
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div>
                <FontAwesomeIcon
                  icon={faUserPlus}
                  className="text-orange-500 text-7xl mb-4"
                />
                <h3 className="font-semibold text-xl">1. Register & Setup</h3>
                <p className="text-gray-500 text-sm mt-2">
                  Easily create your vendor account and add store details.
                </p>
              </div>

              <div>
                <FontAwesomeIcon
                  icon={faUtensils}
                  className="text-orange-500 text-7xl mb-4"
                />
                <h3 className="font-semibold text-xl">2. Create Meal Plans</h3>
                <p className="text-gray-500 text-sm mt-2">
                  Offer daily, weekly, or monthly meal subscriptions.
                </p>
              </div>

              <div>
                <FontAwesomeIcon
                  icon={faUsers}
                  className="text-orange-500 text-7xl mb-4"
                />
                <h3 className="font-semibold text-xl">3. Connect with Customers</h3>
                <p className="text-gray-500 text-sm mt-2">
                  Reach nearby buyers and grow your local customer base.
                </p>
              </div>
            </div>
          </div>
        </section>

        
        <section className="py-16 px-6 bg-white">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Vendors Choose Our Platform
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto mb-12">
              We help local food vendors reach more customers and grow their
              business with simple tools and flexible subscription systems.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-gray-50 rounded-xl shadow hover:shadow-lg transition overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                  className="h-40 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    More Local Customers
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Reach buyers near your location who are searching for fresh
                    homemade meals and daily food subscriptions.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-gray-50 rounded-xl shadow hover:shadow-lg transition overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556911220-bff31c812dba"
                  className="h-40 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    Simple Menu Management
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Add meal plans, update menus, upload food images, and manage
                    pricing easily from your vendor account.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-gray-50 rounded-xl shadow hover:shadow-lg transition overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
                  className="h-40 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">
                    Recurring Orders
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Subscription-based meals help vendors receive steady and
                    predictable weekly orders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        
        <section className="py-14 px-6 bg-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div>
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-orange-500 text-7xl mb-4"
              />
              <h3 className="font-semibold text-xl">Location Based Discovery</h3>
              <p className="text-gray-500 text-sm mt-2">
                Find vendors near you offering fresh home-style food.
              </p>
            </div>

            <div>
              <FontAwesomeIcon
                icon={faCalendarCheck}
                className="text-orange-500 text-7xl mb-4"
              />
              <h3 className="font-semibold text-xl">Flexible Meal Subscription</h3>
              <p className="text-gray-500 text-sm mt-2">
                Choose daily, weekly or monthly meal plans easily.
              </p>
            </div>

            <div>
              <FontAwesomeIcon
                icon={faCreditCard}
                className="text-orange-500 text-7xl mb-4"
              />
              <h3 className="font-semibold text-xl">Secure Payments</h3>
              <p className="text-gray-500 text-sm mt-2">
                Simple and safe online payment methods.
              </p>
            </div>
          </div>
        </section>

        
       <section className="py-16 px-6 bg-green-50">

<div className="max-w-6xl mx-auto text-center">

<h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
How It Works
</h2>

<p className="text-gray-600 max-w-2xl mx-auto mb-12">
Our platform connects hungry customers with local home chefs
through simple meal subscriptions.
</p>

<div className="grid grid-cols-1 md:grid-cols-2 gap-10">


<div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">

<img
src="https://images.unsplash.com/photo-1490645935967-10de6ba17061"
className="h-48 w-full object-cover"
/>

<div className="p-6">

<h3 className="font-semibold text-xl mb-3 text-green-600">
For Buyers
</h3>

<p className="text-gray-600 text-sm leading-relaxed">
Browse nearby vendors, explore their meal plans, and subscribe
to daily, weekly, or monthly homemade meals delivered fresh
from local kitchens.
</p>

<button className="mt-5 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded">
Browse Meals
</button>

</div>
</div>



<div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">

<img
src="https://images.unsplash.com/photo-1556911220-bff31c812dba"
className="h-48 w-full object-cover"
/>

<div className="p-6">

<h3 className="font-semibold text-xl mb-3 text-green-600">
For Vendors
</h3>

<p className="text-gray-600 text-sm leading-relaxed">
Register your kitchen, create meal plans, upload food photos,
and start receiving orders from customers in your local area.
</p>

<button className="mt-5 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded">
Start Selling
</button>

</div>
</div>

</div>

</div>

</section>
      </div>

      <Footer />
    </>
  );
};

export default Home;
