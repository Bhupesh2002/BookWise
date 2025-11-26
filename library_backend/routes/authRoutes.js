const express = require('express');
const { registerMember, loginMember } = require('../controller/authController');

const router = express.Router();

router.post("/register",registerMember);
router.post("/login",loginMember);

module.exports = router;