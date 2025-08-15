import { Router } from 'express';
import passport from '../config/passport.js';
import { getUserProfileWithProjects } from '../controllers/user.controller.js';
import { env } from '../config/env.js';

const router = Router();

router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
  passport.authenticate('google', {
    failureRedirect: '/auth/login-failed',
    // successRedirect: '/auth/login-success'
  }),
  (req, res) => {

    res.redirect(`${process.env.FRONTEND_URL}`);
  }
);

router.get('/login-success', getUserProfileWithProjects);

router.get('/login-failed', (req, res) => {
  res.status(401).json({ message: 'Login gagal' });
});

router.post('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie('pamerhub.sid');
      res.json({ message: 'Logout berhasil' });
    });
  });
});

export default router;
