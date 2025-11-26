const mongoose = require("mongoose");

const ConnectDB = async() => {
    await mongoose.connect( process.env.MONGO_URI)
        .then(()=> console.log("MongoDB Connected Successfully!!"))
        .catch((err)=> console.error("Can't Connect to MongoDB"));
}

module.exports = ConnectDB;