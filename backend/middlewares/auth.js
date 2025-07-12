const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  try{
    const authHeader = req.headers.authorization || req.headers.Authorization;
    
    if(!authHeader) {
        return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: 'Token is not in format' });
    }

    const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Invalid token' });
        }
        console.log("Decoded :  ",decoded);
        req.user = decoded.user;
        return next();
    });
  
  
  }
  catch (error) {
    return res.status(401).json({ message: 'Server error', error });
  }
};

module.exports = {verifyToken};