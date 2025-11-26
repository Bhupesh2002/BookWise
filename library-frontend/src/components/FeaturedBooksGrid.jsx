import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import axios from "axios";


const FeaturedBooksGrid = ({ genre }) => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/books",
          { params:genre && genre !== 'All' ? {genre} :{} ,
        });
        if (!res.data.books) {
          return alert("No Books Found!");
        }
        setBooks(res.data.books); 
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchBooks();
  }, [genre]);

  return (
    <section className="px-6 mb-20">
      <h2 className="text-3xl font-bold mb-6 text-center">Featured Books</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {books.map((book) => (
          <Card
            key={book._id}
            className="border rounded-xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
            <img
              src={book.coverImage || "/images/default.jpg"}
              alt={book.name}
              className="w-full h-60 object-cover rounded-t-xl"
            />
            <CardHeader>
              <CardTitle className="text-lg">{book.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm">{book.author}</p>
              <p className="text-gray-500 text-xs mt-1">
                Genre: {book.genre || "Unknown"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default FeaturedBooksGrid;
