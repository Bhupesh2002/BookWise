const Book = require("../model/Book");


const addBook = async (req, res) => {
  try {
    const { title, author, genre, coverImage ,availableCopies, addedDate } = req.body;
    if (!title || !author) {
      return res.status(400).json({ message: "Name and Author required" });
    }
    const newBook = new Book({title,author,genre,coverImage,availableCopies,addedDate});
    await newBook.save();
    res.status(201).json({
      message: "Book added successfully",
      book: newBook,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateBook = async(req,res,next) => {
    try{
        const { id } = req.params;
        const updatebook = await Book.findByIdAndUpdate(id,req.body,{ new:true });
        if(!updatebook){
            return res.status(404).json({message:"Book not Found!"});
        }
        res.status(200).json({
            message:"Book updated Successfully!",
            book:updatebook
        });
    }
    catch(err){
         res.status(500).json({ message: "Internal Server Error" });
    }
}

const deleteBook = async(req,res,next) => {
    try {
        const { id } = req.params;
        const deletedBook = await Book.findByIdAndDelete(id);
        if (!deletedBook) {
        return res.status(404).json({ message: "Book not found!" });
        }
        res.status(200).json({
        message: "Book deleted successfully",
        book: deletedBook,
        });
    } 
    catch(err){
        res.status(500).json({ message: "Internal Server Error" });
    }
}

module.exports = { addBook, updateBook, deleteBook };