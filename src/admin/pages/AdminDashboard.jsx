import React, { useState } from "react";

const buyersData = [
  {
    id: 1,
    name: "Rahul",
    email: "rahul@gmail.com"
  },
  {
    id: 2,
    name: "Sarah",
    email: "sarah@gmail.com"
  }
];

const vendorsData = [
  {
    id: 1,
    name: "Mamma's Kitchen",
    email: "mamma@gmail.com"
  },
  {
    id: 2,
    name: "Spice Corner",
    email: "spice@gmail.com"
  }
];

const AdminDashboard = () => {

  const [view, setView] = useState("");

  return (

    <div className="bg-white min-h-screen py-12 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Title */}

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-10">
          Admin Dashboard
        </h1>

        {/* Buttons */}

        <div className="flex justify-center gap-6 mb-10">

          <button
            onClick={() => setView("buyers")}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            View Buyers
          </button>

          <button
            onClick={() => setView("vendors")}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            View Vendors
          </button>

        </div>


        {/* Buyers Table */}

        {view === "buyers" && (

          <div className="bg-gray-50 p-6 rounded-lg shadow">

            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Buyers List
            </h2>

            <table className="w-full border">

              <thead className="bg-gray-100">

                <tr>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                </tr>

              </thead>

              <tbody>

                {buyersData.map((buyer) => (

                  <tr key={buyer.id} className="border-t">

                    <td className="p-3">{buyer.name}</td>
                    <td className="p-3">{buyer.email}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}


        {/* Vendors Table */}

        {view === "vendors" && (

          <div className="bg-gray-50 p-6 rounded-lg shadow">

            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Vendors List
            </h2>

            <table className="w-full border">

              <thead className="bg-gray-100">

                <tr>
                  <th className="p-3 text-left">Vendor Name</th>
                  <th className="p-3 text-left">Email</th>
                </tr>

              </thead>

              <tbody>

                {vendorsData.map((vendor) => (

                  <tr key={vendor.id} className="border-t">

                    <td className="p-3">{vendor.name}</td>
                    <td className="p-3">{vendor.email}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );
};

export default AdminDashboard;