import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
// import { FaEdit } from 'react-icons'
 
const AddBook = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // If available → Edit Mode

  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "",
    coverImage: "",
    availableCopies: "",
    addedDate: "",
  });

  // Fetch book details if editing
  useEffect(() => {
    if (isEdit) {
      const fetchBook = async () => {
        try {
          const token = localStorage.getItem("token");
          const { data } = await axios.get(
            `http://localhost:5000/books/${id}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          const book = data.book;
          setFormData({
            title: book.title,
            author: book.author,
            genre: book.genre,
            coverImage: book.coverImage,
            availableCopies: book.availableCopies,
            addedDate: book.addedDate ? book.addedDate.split("T")[0] : "",
        });
        } catch (err) {
          toast.error("Failed to load book details");
        }
      };
      fetchBook();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (isEdit) {
        await axios.put(
          `http://localhost:5000/admin/update-book/${id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Book updated successfully!");
      } else {
        await axios.post(
          "http://localhost:5000/admin/add-book",
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Book added successfully!");
      }
      navigate("/admin/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong!");
    }
  };

  const handleCancel = () => {
    navigate("/admin/dashboard");
  };
  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold mb-5">
        {isEdit ? "Update Book" : "Add New Book"}
      </h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="title" placeholder="Title"
          className="w-full p-3 border rounded-lg"
          onChange={handleChange} value={formData.title} />
        <input type="text" name="author" placeholder="Author"
          className="w-full p-3 border rounded-lg"
          onChange={handleChange} value={formData.author} />
        <input type="text" name="genre" placeholder="Genre"
          className="w-full p-3 border rounded-lg"
          onChange={handleChange} value={formData.genre} />
        <input type="text" name="coverImage" placeholder="Cover Image URL"
          className="w-full p-3 border rounded-lg"
          onChange={handleChange} value={formData.coverImage} />
        <input type="number" name="availableCopies" placeholder="Copies"
          className="w-full p-3 border rounded-lg"
          onChange={handleChange} value={formData.availableCopies} />
        <input type="date" name="addedDate"
          className="w-full p-3 border rounded-lg"
          onChange={handleChange} value={formData.addedDate} />
        <div className="w-full mt-5 flex gap-2">
          <button
            type="submit"
            className="w-1/2 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
            {isEdit ? "Update Book" : "Add Book"}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="w-1/2 bg-red-600 text-white p-3 rounded-lg hover:bg-red-700">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBook;
