const express = require("express");
const { addBook, updateBook, deleteBook } = require("../controller/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/",authMiddleware,adminMiddleware,(req,res)=>{
    res.status(200).json({
        success:true,
        admin:req.member,
    });
});
router.post("/add-book",authMiddleware,adminMiddleware,addBook);
router.put("/update-book/:id", authMiddleware,adminMiddleware,updateBook);
router.delete("/delete-book/:id", authMiddleware,adminMiddleware,deleteBook);

module.exports = router;
