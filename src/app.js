import express from 'express';
import { sessionMiddleware } from './middlewares/session.js';

import passport from './config/passport.js';
import authRoutes from './routes/auth.routes.js';
import eventRoutes from './routes/event.routes.js';
import projectRoutes from './routes/project.routes.js'
import ratingRoutes from './routes/rating.routes.js';
import cloudinaryRoutes from './routes/cloudinary.routes.js';


const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(sessionMiddleware());

app.use(passport.initialize());
app.use(passport.session());

app.use('/auth', authRoutes);
app.use('/events', eventRoutes);
app.use('/projects', projectRoutes);
app.use('/ratings', ratingRoutes);
app.use('/upload', cloudinaryRoutes);


app.get('/test-session', (req, res) => {
  if (!req.session.views) {
    req.session.views = 1;
  } else {
    req.session.views++;
  }
  res.json({ views: req.session.views });
});

export default app;
