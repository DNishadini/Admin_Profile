import React from "react";

const Profile = () => {
  return (
    <div className="container mx-auto p-6">
      {/* Profile Card */}
      <div className="bg-white shadow-xl rounded-lg p-6 max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="flex justify-center mb-6">
          <img
            src="https://randomuser.me/api/portraits/men/1.jpg" // Replace with your profile image
            alt="Profile"
            className="rounded-full w-32 h-32"
          />
        </div>

        {/* Profile Name and Info */}
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-gray-800">
            Natashia Khaleira
          </h2>
          <p className="text-gray-600 text-lg">Admin</p>
          <p className="text-gray-500">Leeds, United Kingdom</p>
        </div>

        {/* Personal Information */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-800">
            Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="flex justify-between">
              <span className="text-gray-500">First Name:</span>
              <span className="text-gray-800">Natashia</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Last Name:</span>
              <span className="text-gray-800">Khaleira</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Email:</span>
              <span className="text-gray-800">info@binary-fusion.com</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Phone Number:</span>
              <span className="text-gray-800">(+62) 821 2554-5846</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Date of Birth:</span>
              <span className="text-gray-800">12-10-1990</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">User Role:</span>
              <span className="text-gray-800">Admin</span>
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-800">Address</h3>
          <div className="flex justify-between mt-4">
            <span className="text-gray-500">Country:</span>
            <span className="text-gray-800">United Kingdom</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">City:</span>
            <span className="text-gray-800">Leeds, East London</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Postal Code:</span>
            <span className="text-gray-800">ERT 1254</span>
          </div>
        </div>

        {/* Edit Button */}
        <div className="text-center mt-8">
          <button className="btn btn-primary px-6 py-2 rounded-full">
            Edit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
