import express from 'express';
import {
  getAllProjects,
  getProjectsByEvent,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} from '../controllers/project.controller.js';
import { isAuthenticated } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', getAllProjects);

router.get('/event/:eventId', getProjectsByEvent);

router.get('/:id', getProjectById);

router.post('/', isAuthenticated, createProject);

router.put('/:id', isAuthenticated, updateProject);

router.delete('/:id', isAuthenticated, deleteProject);

export default router;
