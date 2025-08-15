import dotenv from 'dotenv';
dotenv.config();

export const env = {
  app: {
    port: process.env.PORT || 3000
  },
  db: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    name: process.env.DB_NAME || 'pamerhub'
  },
  session: {
    secret: process.env.SESSION_SECRET || 'ne84nnfi9ow&^eff9fe',
    maxAge: parseInt(process.env.SESSION_MAX_AGE, 10) || 1000 * 60 * 60 * 24 * 7 
  },
  google: {
    clientID: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback'
  }
};
