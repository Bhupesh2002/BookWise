import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { FaEdit,FaTrash,FaArrowLeft} from "react-icons/fa";

const BooksList = () => {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate( );

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get(
          "http://localhost:5000/books",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setBooks(data.books);
      } catch (err) {
        toast.error("Failed to load books");
      }
    };

    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const token = localStorage.getItem("token");
          await axios.delete(`http://localhost:5000/admin/delete-book/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          Swal.fire("Deleted!", "Book has been deleted.", "success");
          setBooks((prev) => prev.filter((b) => b._id !== id));
        } catch (err) {
          Swal.fire("Error!", "Failed to delete book", "error");
        }
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-bold mb-5">Books</h1>

      {books.length === 0 ? (
        <p className="text-gray-500">No books found</p>
      ) : (
        <div className="space-y-4">
          {books.map((book) => (
            <div
              key={book._id}
              className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h2 className="font-semibold">{book.title}</h2>
                <p className="text-sm text-gray-600">{book.author}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/admin/edit-book/${book._id}`)}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition">
                    <FaEdit size={18} />
                  </button>
                <button
                  onClick={() => handleDelete(book._id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
                    <FaTrash size={18}/>
                  </button>
                </div>  
            </div>
          ))}
          <div className="flex justify-end mt-6">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                <FaArrowLeft size={18}/>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BooksList;
