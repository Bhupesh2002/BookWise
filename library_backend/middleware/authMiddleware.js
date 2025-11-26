const jwt = require("jsonwebtoken");
const Member = require("../model/Member");


const authMiddleware = async(req,res,next) => {
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        try{
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token,process.env.SECRET_KEY);
            req.member = await Member.findById(decoded.id).select("-password");
            if(!req.member){
                return res.status(404).json({message:"Member not found!!"});
            }
            return next();
        }
        catch(err){
            console.error(err);
            return res.status(401).json({message:"Not Authorized! Invalid Token"});
        }
    }
    if(!token){
        return res.status(401).json({message:"Not Authorized! No Token!"});
    }
} 

module.exports = authMiddleware;


