const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const adminRoutes = require("./routes/adminRoutes");
const ConnectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

ConnectDB();

app.use("/auth",authRoutes);
app.use("/books",bookRoutes);
app.use("/admin",adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT ,()=>{
    console.log(`Server running on port ${PORT}`);
});
