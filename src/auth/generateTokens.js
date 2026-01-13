import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config(); // Cargar variables de entorno desde el archivo .env

export const sign = (payload, isAccessToken) => {
  return jwt.sign(
    payload,
    // isAccessToken
    //   ? process.env.ACCESS_TOKEN_SECRET
    //   : process.env.REFRESH_TOKEN_SECRET,
    isAccessToken ? process.env.JWT_SECRET : process.env.JWT_REFRESH_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: 3600,
    }
  );
};

export const generateAccessToken = (user) => {
  return sign({ user }, true);
};

export const generateRefreshToken = (user) => {
  return sign({ user }, false);
};
