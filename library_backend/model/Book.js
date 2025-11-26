const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    author:{
        type:String,
        required:true,
        trim:true
    },
    genre:{
        type:String,
        default:"General"
    },
    coverImage:{
        type:String,
        default:""
    },
    availableCopies:{
        type:Number,
        required:true,
        default:1
    },
    addedDate:{
        type:Date,
        default:Date.now
    }
},{ timestamps:true }
);

const Book = mongoose.model("Book",bookSchema);

module.exports = Book;