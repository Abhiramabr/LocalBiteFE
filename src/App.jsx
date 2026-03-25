import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Vendors from "./pages/Vendors";
import VendorMeals from "./pages/VendorMeals";
import AddMeals from "./Vendor/pages/AddMeals";
import AdminDashboard from "./admin/pages/AdminDashboard";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Auth />} />
      <Route path="/register" element={<Auth isRegister={true} />} />
      <Route path='/vendors' element={<Vendors/>}/>
      <Route path="/vendormeals" element={<VendorMeals/>}/>

      <Route path="/addmeals" element={<AddMeals/>}/>

      <Route path="/admin-dashboard" element={<AdminDashboard/>}/>
    </Routes>
  );
};

export default App;
