import React, { useState } from "react";
import Layout from "../components/Layout";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Footer from "../components/Footer";
import { Button } from "../components/ui/Button";

const ProfilePage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
      <div>
    <Layout activeTab="Profile">
        <h1 className="text-4xl font-semibold text-gray-900 mb-1">Profile</h1>
        <p className="text-md text-[#4580A1] mb-8">
          Manage your account settings and preferences.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Personal Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Phone Number
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF]"
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Security</h2>
          <div className="relative">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </section>

        <Button variant="Blue">Update Profile</Button>
    </Layout>
        <Footer />
      </div>
  );
};

export default ProfilePage;
