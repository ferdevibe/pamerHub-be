import * as ProjectModel from '../models/project.model.js';

export const getAllProjects = async (req, res) => {
  try {
    const projects = await ProjectModel.getAllProjects();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data project', error: error.message });
  }
};


export async function getProjectsByEvent(req, res) {
  try {
    const { eventId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const offset = (page - 1) * limit;

    const total = await ProjectModel.countProjectsByEventId(eventId);
    const data = await ProjectModel.getProjectsByEventId(eventId, limit, offset);
  


    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal mengambil project' });
  }
}


export const getProjectById = async (req, res) => {
  const id = req.params.id;
  const userId = req.user?.id || null;
  const ip = req.ip;

  try {
    const project = await ProjectModel.getProjectById(id);
    if (!project) {
      return res.status(404).json({ message: 'Project tidak ditemukan' });
    }

    await ProjectModel.incrementProjectView(id, userId, ip);

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data project', error: error.message });
  }
};

export const createProject = async (req, res) => {
  const {
    event_id,
    title,
    owner_id
  } = req.body;

  if (!event_id || !title || !owner_id) {
    return res.status(400).json({ message: 'Field event_id, title, dan owner_id wajib diisi' });
  }

  try {
    const projectId = await ProjectModel.createProject(req.body);
    res.status(201).json({ message: 'Project berhasil dibuat', projectId });
  } catch (error) {
    res.status(500).json({ message: 'Gagal membuat project', error: error.message });
  }
};

export const updateProject = async (req, res) => {
  const id = req.params.id;
  const {
    event_id,
    title,
    owner_id
  } = req.body;

  if (!event_id || !title || !owner_id) {
    return res.status(400).json({ message: 'Field event_id, title, dan owner_id wajib diisi' });
  }

  try {
    const affectedRows = await ProjectModel.updateProject(id, req.body);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Project tidak ditemukan' });
    }
    res.json({ message: 'Project berhasil diupdate' });
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengupdate project', error: error.message });
  }
};

export const deleteProject = async (req, res) => {
  const id = req.params.id;
  try {
    const affectedRows = await ProjectModel.deleteProject(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Project tidak ditemukan' });
    }
    res.json({ message: 'Project berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: 'Gagal menghapus project', error: error.message });
  }
};