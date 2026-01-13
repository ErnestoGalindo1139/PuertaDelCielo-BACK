import { getTokenFromHeader } from './getTokenFromHeader';
import { verifyAccessToken } from './verifyTokens';

export const authenticate = (req, res, next) => {
  const token = getTokenFromHeader(req.headers);

  if (token) {
    const decoded = verifyAccessToken(token);

    if (decoded) {
      res.json({
        success: true,
        message: 'Inicio de sesion exitoso',
        body: { user: decoded.user },
      });
      next();
    } else {
      return res.json({
        success: false,
        message: 'No se proporciono el accessToken',
        body: {},
      });
    }
  } else {
    return res.json({
      success: false,
      message: 'No se proporciono el accessToken',
      body: {},
    });
  }
};
