import React, { useEffect, useState } from "react";

import axios from "axios";


const NewArrivals = () => {
    const [books,setBooks] = useState([]);
    
    useEffect(()=>{
        const fetchBooks = async() => {
            try{
                const res = await axios.get("http://localhost:5000/books/new");
                setBooks(res.data.books);
            }
            catch(err){
                console.error("Fetch Error",err);
            }
        }
        fetchBooks();
    },[]);

    return(
        <div className="px-6 py-10">
            <h2 className="text-2xl font-bold mb-6 text-center">📚 New Arrivals</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {books.map((book) => (
                <div key={book._id}
                    className="shadow-md rounded-xl border p-4 hover:shadow-xl transition">
                    <img src={book.coverImage || null} alt={book.title}
                    className="w-full h-48 object-cover rounded-lg"/>
                    <h3 className="font-semibold text-lg mt-3">{book.title}</h3>
                    <p className="text-sm text-gray-600">{book.author}</p>
                    <p className="text-sm mt-1 font-medium text-blue-600">
                    {book.genre}
                    </p>
                </div>
                ))}
            </div>
        </div>
    );
}


export default NewArrivals;