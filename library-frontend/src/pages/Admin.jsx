import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaBook, FaPlus, FaEdit, FaTrash, FaUserShield, FaArrowLeft } from "react-icons/fa";

const AdminDashboard = () => {

  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:5000/admin", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setAdmin(res.data.admin);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchAdmin();
  }, []);

  if (loading) {
    return <p className="p-8 text-gray-600">Loading dashboard...</p>;
  }
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <FaUserShield className="text-blue-600" /> Admin Dashboard
        </h1>
        <p className="text-gray-600 mt-2">Manage books and system settings</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Admin Details</h2>
        <div className="space-y-2">
          <p><span className="font-medium">Name:</span> {admin?.fullName}</p>
          <p><span className="font-medium">Email:</span> {admin?.email}</p>
          <p><span className="font-medium">Role:</span> {admin?.role}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <Link
          to="/admin/add-book"
          className="bg-green-500 text-white p-6 rounded-xl shadow
           hover:bg-green-600 transition flex flex-col items-center gap-3">
          <FaPlus size={26} />
          <span className="font-semibold">Add New Book</span>
        </Link>
        <Link
          to="/admin/books"
          className="bg-blue-500 text-white p-6 rounded-xl shadow 
          hover:bg-blue-600 transition flex flex-col items-center gap-3">
          <FaEdit size={26} />
          <span className="font-semibold">Update Books</span>
        </Link>
      </div>
      <div className="flex justify-end mt-4">
      <button
          className="mt-5 px-8 py-3 text-white bg-gray-500 rounded-lg 
          hover:bg-gray-700 transition flex items-center gap-2"
          onClick={() => navigate("/")}>
          <FaArrowLeft />
          <span>Go To Home</span>
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
