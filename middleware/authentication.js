const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization-token'];
  const token = authHeader && authHeader.split(' ')[1];

  console.log('token',authHeader);
  if (token == null) {
    return res.status(401).json({ message: 'authorization-token must be required to proceed further.', success: false }); // Unauthorized
  }

  jwt.verify(token, process.env.TOKEN_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token not matched', success: false }); // Forbidden
    }
    req.user = user;
    next();
  });
}

module.exports = authenticateToken;
