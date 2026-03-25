import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faEye,
  faEyeSlash,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import bgImage from "../assets/login-bg.avif";
import illustration from "../assets/login-illustration.jpg";

const Auth = ({ isRegister }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("");

  useEffect(() => {
    setRole("");
  }, [isRegister]);

  const [formData, setFormData] = useState({
    Username: "",
    email: "",
    password: "",
    userType: "",
    proPic: null,
    location: null,
  });

  console.log(formData)

  const [proPicPreview, setProPicPreview] = useState(
    "https://thumbs.dreamstime.com/b/profile-picture-placeholder-icon-design-white-bubble-chat-head-user-s-figure-avatar-vector-illustration-198816164.jpg",
  );

  const onProPicChange = (e) => {
    let urlPath = URL.createObjectURL(e.target.files[0]);

    setProPicPreview(urlPath);
    setFormData({ ...formData, proPic: e.target.files[0] });
  };

  return (
    <>
      <Header />

      {/* Background */}
      <div className="relative min-h-screen flex items-center justify-center px-4">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={bgImage}
            alt="food"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
        </div>

        {/* Card */}
        <div className="relative z-10 w-full max-w-md p-8 rounded-2xl bg-white/70 backdrop-blur-lg shadow-2xl transition hover:scale-[1.01]">
          {/* Title */}
          <h2 className="text-3xl font-bold text-center mb-6 tracking-tight">
            {isRegister ? "Create your account" : "Log in to Local Bites"}
          </h2>

          {/* LOGIN */}
          {!isRegister && (
            <>
              {/* Illustration */}
              <div className="bg-white/70 backdrop-blur-sm p-3 rounded-full w-fit mx-auto mb-4">
                <img
                  src={illustration}
                  alt="food"
                  className="w-20 rounded-full"
                />
              </div>
              <div className="flex flex-col gap-5">
                <div>
                  <label className="text-sm text-gray-600">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Enter your email"
                    className="w-full mt-1 px-4 py-2 rounded-xl bg-gray-100 focus:bg-white border border-transparent focus:border-orange-400 focus:ring-2 focus:ring-orange-300 outline-none transition"
                  />
                </div>

                <div className="relative">
                  <label className="text-sm text-gray-600">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder="Enter your password"
                    className="w-full mt-1 px-4 py-2 rounded-xl bg-gray-100 focus:bg-white border border-transparent focus:border-orange-400 focus:ring-2 focus:ring-orange-300 outline-none transition"
                  />

                  <FontAwesomeIcon
                    icon={showPassword ? faEye : faEyeSlash}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-10 cursor-pointer text-gray-500 hover:text-gray-700 transition"
                  />
                </div>

                <p className="text-right text-sm text-orange-400 hover:underline cursor-pointer">
                  Forgot Password?
                </p>

                <button className="bg-linear-to-r from-orange-500 to-orange-400 text-white py-3 rounded-full font-semibold shadow-md hover:shadow-xl hover:-translate-y-0.5 transition">
                  Log in
                </button>
              </div>

              <p className="text-center text-sm mt-5 text-gray-600">
                Need an account?{" "}
                <Link
                  to="/register"
                  className="text-orange-600 font-semibold hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </>
          )}

          {/* REGISTER */}
          {isRegister && (
            <>
              {role === "" && (
                <div className="flex flex-col gap-4">
                  <div className="bg-white/70 backdrop-blur-sm p-3 rounded-full w-fit mx-auto mb-4">
                    <img
                      src={illustration}
                      alt="food"
                      className="w-20 rounded-full"
                    />
                  </div>

                  <button
                    onClick={() => {
                      setRole("buyer");
                      setFormData({ ...formData, userType: "buyer" });
                    }}
                    className="bg-linear-to-r from-green-600 to-green-500 text-white py-3 rounded-xl shadow hover:shadow-lg hover:-translate-y-0.5 transition"
                  >
                    Register as Buyer
                  </button>

                  <button
                    onClick={() => {
                      setRole("vendor");
                      setFormData({ ...formData, userType: "vendor" });
                    }}
                    className="bg-linear-to-r from-orange-500 to-orange-400 text-white py-3 rounded-xl shadow hover:shadow-lg hover:-translate-y-0.5 transition"
                  >
                    Register as Vendor
                  </button>
                </div>
              )}

              {role === "buyer" && (
                <div className="flex flex-col gap-4">
                  <div className="bg-white/70 backdrop-blur-sm p-3 rounded-full w-fit mx-auto mb-4">
                    <img
                      src={illustration}
                      alt="food"
                      className="w-20 rounded-full"
                    />
                  </div>

                  <input
                    type="text"
                    value={formData.Username}
                    onChange={(e) =>
                      setFormData({ ...formData, Username: e.target.value })
                    }
                    placeholder="Name"
                    className="px-4 py-2 rounded-xl bg-gray-100 focus:bg-white border border-transparent focus:border-green-400 focus:ring-2 focus:ring-green-300 outline-none transition"
                  />

                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Email"
                    className="px-4 py-2 rounded-xl bg-gray-100 focus:bg-white border border-transparent focus:border-green-400 focus:ring-2 focus:ring-green-300 outline-none transition"
                  />

                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder="Password"
                    className="px-4 py-2 rounded-xl bg-gray-100 focus:bg-white border border-transparent focus:border-green-400 focus:ring-2 focus:ring-green-300 outline-none transition"
                  />

                  <button className="bg-linear-to-r from-green-600 to-green-500 text-white py-3 rounded-xl shadow hover:shadow-lg hover:-translate-y-0.5 transition">
                    Register
                  </button>
                </div>
              )}

              {role === "vendor" && (
                <div className="flex flex-col gap-4">
                  <div className="bg-white/70 backdrop-blur-sm rounded-full w-fit mx-auto mb-4 ">
                    <label htmlFor="pro" className="cursor-pointer">
                      <img
                        className="w-24 h-24 object-cover rounded-full"
                        src={proPicPreview}
                        alt="profile"
                      />
                      <input
                        onChange={onProPicChange}
                        hidden
                        type="file"
                        id="pro"
                      />
                    </label>
                  </div>

                  <input
                    type="text"
                    value={formData.Username}
                    onChange={(e) =>
                      setFormData({ ...formData, Username: e.target.value })
                    }
                    placeholder="Vendor Name"
                    className="px-4 py-2 rounded-xl bg-gray-100 focus:bg-white border border-transparent focus:border-orange-400 focus:ring-2 focus:ring-orange-300 outline-none transition"
                  />

                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Email"
                    className="px-4 py-2 rounded-xl bg-gray-100 focus:bg-white border border-transparent focus:border-orange-400 focus:ring-2 focus:ring-orange-300 outline-none transition"
                  />

                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder="Password"
                    className="px-4 py-2 rounded-xl bg-gray-100 focus:bg-white border border-transparent focus:border-orange-400 focus:ring-2 focus:ring-orange-300 outline-none transition"
                  />

                  <div className="flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.geolocation.getCurrentPosition((pos) => {
                          setFormData({
                            ...formData,
                            location: {
                              lat: pos.coords.latitude,
                              lng: pos.coords.longitude,
                            },
                          });
                        });
                      }}
                      className="flex items-center gap-2 px-4 py-2 rounded-full 
               bg-linear-to-r from-green-400 to-emerald-500 
               text-white font-medium shadow-md 
               hover:scale-105 hover:shadow-lg 
               active:scale-95 transition-all duration-200"
                    >
                      <FontAwesomeIcon icon={faLocationDot} />
                      Use Current Location
                    </button>

                    {/* Status UI */}
                    {formData.location ? (
                      <div className="flex items-center gap-2 text-green-600 text-sm bg-green-100 px-3 py-1 rounded-full">
                        <FontAwesomeIcon icon={faCheck} />
                        Location captured
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400">
                        Tap to auto-detect your location
                      </p>
                    )}
                  </div>
                  <button className="bg-linear-to-r from-orange-500 to-orange-400 text-white py-3 rounded-xl shadow hover:shadow-lg hover:-translate-y-0.5 transition">
                    Register Vendor
                  </button>
                </div>
              )}

              <p className="text-center text-sm mt-5 text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-green-600 font-semibold hover:underline"
                >
                  Login
                </Link>
              </p>
            </>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Auth;
