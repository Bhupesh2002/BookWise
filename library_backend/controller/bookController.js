const Book = require("../model/Book");

const getBooks = async (req, res) => {
  try {
    const { search, genre, available } = req.query;
    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } }
      ];
    }
    if (genre) {
      query.genre = genre;
    }
    if (available === "true") {
      query.availableCopies = { $gt: 0 };
    }
    const books = await Book.find(query);
    
    res.status(200).json({
      message: "Books fetched successfully",
      books: books || [],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book fetched", book });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const newArrivals = async(req,res,next) => {
  try{
    const books = await Book.find().sort({ createdAt: -1 }).limit(5);
    res.status(200).json({message:"New Arrivals",books});
  }
  catch(err){
    res.status(500).json({message:"Server Error",error:err});
  }
}


module.exports = { getBooks, getBookById, newArrivals };