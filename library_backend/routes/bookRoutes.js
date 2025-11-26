const express = require("express");
const { getBooks,getBookById,newArrivals } = require("../controller/bookController");

const router = express.Router();


router.get("/",getBooks);
router.get("/new",newArrivals);
router.get("/:id",getBookById);

module.exports = router;
