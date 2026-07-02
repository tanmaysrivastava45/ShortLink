import jwt from 'jsonwebtoken';

export const generateTokenAndSetCookie = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });

  const maxAge = 7 * 24 * 60 * 60 * 1000;

  const isProd = process.env.NODE_ENV === 'production' || process.env.RENDER === 'true' || process.env.VERCEL === '1';

  res.cookie('jwt', token, {
    // httpOnly prevents client-side JS from accessing token (mitigates XSS)
    httpOnly: true,
    secure: isProd,
    // sameSite 'none' needed for cross-domain cookies in prod (Vercel -> Render)
    sameSite: isProd ? 'none' : 'lax',
    maxAge,
  });

  return token;
};
