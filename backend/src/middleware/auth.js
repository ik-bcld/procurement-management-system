import jwt from 'jsonwebtoken';

// TODO: Implement JWT authentication middleware
export const authenticate = (req, res, next) => {
  // Extract token from Authorization header
  // Verify token
  // Attach user to req.user
  next();
};
