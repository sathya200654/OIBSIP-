const jwt = require('jsonwebtoken');

const generateToken = (payload, expiresIn) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: expiresIn || process.env.JWT_EXPIRE || '24h',
  });
};

module.exports = generateToken;
