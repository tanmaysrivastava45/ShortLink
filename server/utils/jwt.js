import jwt from 'jsonwebtoken';

export const generateTokenAndSetCookie = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });

  const maxAge = 7 * 24 * 60 * 60 * 1000;

  res.cookie('jwt', token, {
    // httpOnly prevents client-side JS from accessing token (mitigates XSS)
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    // sameSite 'none' needed for cross-domain cookies in prod (Vercel -> Render)
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge,
  });

  return token;
};
