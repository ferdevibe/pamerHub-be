import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { env } from './env.js';
import { pool } from './database.js';

async function findOrCreateUser(profile) {
  const email = profile.emails?.[0]?.value || null;
  const name = profile.displayName || null;
  const avatar = profile.photos?.[0]?.value || null;

  if (!email) throw new Error('Google profile email is required');

  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);

  if (rows.length > 0) {
    await pool.query('UPDATE users SET last_login = NOW(), avatar_url = ? WHERE email = ?', [avatar, email]);
    return rows[0];
  }

  const [result] = await pool.query(
    `INSERT INTO users (name, email, role, avatar_url, last_login, created_at)
    VALUES (?, ?, 'user', ?, NOW(), NOW())`,
    [name, email, avatar]
  );

  const [newUserRows] = await pool.query('SELECT * FROM users WHERE id = ?', [result.insertId]);
  return newUserRows[0];
}

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const [rows] = await pool.query('SELECT id,name,role FROM users WHERE id = ?', [id]);
    if (rows.length === 0) return done(null, false);
    done(null, rows[0]);
  } catch (error) {
    done(error, null);
  }
});

passport.use(new GoogleStrategy({
    clientID: env.google.clientID,
    clientSecret: env.google.clientSecret,
    callbackURL: env.google.callbackURL
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const user = await findOrCreateUser(profile);
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  }
));

export default passport;
