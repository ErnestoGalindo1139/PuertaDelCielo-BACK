import jwt from 'jsonwebtoken';

export const verifyAccessToken = (token) => {
  return jwt.verify(token.Token, process.env.JWT_SECRET);
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token.Token, process.env.JWT_REFRESH_SECRET);
};
