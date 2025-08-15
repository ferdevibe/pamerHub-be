import express from 'express';
import {
  getAllEvents,
  listActiveEvents,
  createEvent,
  updateEvent,
  deleteEvent
} from '../controllers/event.controller.js';
import { isAuthenticated, hasRole } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', getAllEvents);

router.get('/active', listActiveEvents);

router.post('/', isAuthenticated, hasRole('admin'), createEvent);

router.put('/:id', isAuthenticated, hasRole('admin'), updateEvent);

router.delete('/:id', isAuthenticated, hasRole('admin'), deleteEvent);

export default router;
