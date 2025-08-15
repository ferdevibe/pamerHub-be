import session from 'express-session';
import mysqlSessionFactory from 'express-mysql-session';
import { env } from '../config/env.js';

const MySQLStore = mysqlSessionFactory(session);

export const sessionMiddleware = () => {
  const store = new MySQLStore({
    host: env.db.host,
    user: env.db.user,
    password: env.db.password,
    database: env.db.name,
    createDatabaseTable: true,
    clearExpired: true,
  });

  return session({
    key: 'pamerhub.sid',
    secret: env.session.secret,
    store,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: env.session.maxAge,
    },
  });
};
