import React, { useEffect, useState } from "react";
import axios from "axios";
import BookCard3D from "@/components/ui/ThreeDCard";
import NavBar from "@/components/NavBar";

const CatalogPage = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch all books (or search books)
  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/books", {
        params: { search: search || "" }, // only send search if available
      });

      setBooks(res.data.books || []);
    } catch (err) {
      console.error(err);
      setBooks([]);
    }
  };

  // Load books on first render
  useEffect(() => {
    fetchBooks();
  }, []);

  // Trigger search when pressing Enter
  const handleSearch = (e) => {
    if (e.key === "Enter") {
      fetchBooks();
    }
  };

  return (
    <div>
        <NavBar/>  
        <div className="px-6 py-8">
        {/* Search Box */}
        <div className="flex justify-center mb-8">
            <input
            type="text"
            placeholder="Search books by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            className="w-full max-w-lg border border-gray-300 rounded-lg px-4 py-2 shadow-sm 
                        focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.length > 0 ? (
            books.map((book) => (
                <BookCard3D
                key={book._id}
                title={book.title}
                author={book.author}
                genre={book.genre}
                coverImage={book.coverImage}
                />
            ))
            ) : (
            <p className="text-center text-gray-500 col-span-full">No books found.</p>
            )}
        </div>
        </div>
    </div>
  );
};

export default CatalogPage;
