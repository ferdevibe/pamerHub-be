import express from 'express';
import {
  getRatingsByProject,
  createRating,
  updateRating,
  deleteRating
} from '../controllers/rating.controller.js';
import { isAuthenticated, hasRole } from '../middlewares/auth.js';

const router = express.Router();

router.get('/project/:project_id',getRatingsByProject);

router.post('/', isAuthenticated, createRating);

router.put('/:id', isAuthenticated, hasRole('admin'),updateRating);

router.delete('/:id', isAuthenticated, hasRole('admin'),deleteRating);

export default router;
