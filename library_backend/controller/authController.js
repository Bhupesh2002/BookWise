const Member = require("../model/Member");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const registerMember = async(req,res,next) => {
    try{
        const {fullName, email, password, confirmPassword} = req.body;
        
        if(!fullName || !email || !password || !confirmPassword){
            return res.status(400).json({message:"Please Provide All Fields!"});
        }

        if(password !== confirmPassword){
            return res.status(400).json({message:"Password Doesn't match!"});
        }

        const existingMember = await Member.findOne({ email });
        if(existingMember){
            return res.status(400).json({message:"Member Already exists!"});
        }

        const newMember = new Member({ fullName,email,password });
        await newMember.save();
        res.status(201).json({message:"Member Registered Successfully"}, newMember);
    }
    catch(err){
        console.error(err);
        res.status(500).json({ message: "Server Error", error: err.message });
    }
}

const loginMember = async(req,res,next) => {
    try{
        const { email,password } = req.body;

        if(!email || !password){
            return res.status(400).json({message:"Please Provide All Fields!"});
        }

        const member = await Member.findOne({ email });
        if(!member){
            return res.status(404).json({message:"Member not Found!"});
        }

        const isMatch = await bcrypt.compare(password,member.password);
        if(!isMatch){
            return res.status(401).json({message:"Invalid Password!"});
        }

        const token = jwt.sign({ id:member._id, role:member.role },process.env.SECRET_KEY,{ expiresIn:process.env.SECRET_EXPIRE});
        res.status(200).json({message:"Login Successful!", token, member});
    }
    catch(err){
        console.error(err);
        res.status(500).json({ message: "Server Error", error: err.message });
    }
}

module.exports = { registerMember, loginMember };