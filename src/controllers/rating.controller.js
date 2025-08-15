import * as RatingModel from '../models/rating.model.js';

export const getRatingsByProject = async (req, res) => {
  const {project_id} = req.params;
  try {
    const ratings = await RatingModel.getRatingsByProject(project_id);
    const stats = await RatingModel.getAverageRatingByProject(project_id);

    res.json({
      average_score: Number(stats.average_score || 0).toFixed(1),
      total_reviews: stats.total_reviews,
      ratings
    });
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data rating', error: error.message });
  }
};


export const createRating = async (req, res) => {
  const { project_id, score, comment } = req.body;
  const user_id = req.user.id;

  if (!project_id || !score) {
    return res.status(400).json({ message: 'Field project_id dan score wajib diisi' });
  }

  if (score < 1 || score > 5) {
    return res.status(400).json({ message: 'Score harus antara 1 sampai 5' });
  }

  try {
    const ratingId = await RatingModel.createRating({ project_id, user_id, score, comment });
    res.status(201).json({ message: 'Rating berhasil dibuat', ratingId });
  } catch (error) {
    res.status(500).json({ message: 'Gagal membuat rating', error: error.message });
  }
};

export const updateRating = async (req, res) => {
  const id = req.params.id;
  const { score, comment } = req.body;

  if (!score) {
    return res.status(400).json({ message: 'Field score wajib diisi' });
  }

  if (score < 1 || score > 5) {
    return res.status(400).json({ message: 'Score harus antara 1 sampai 5' });
  }

  try {
    const affectedRows = await RatingModel.updateRating(id, { score, comment });
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Rating tidak ditemukan' });
    }
    res.json({ message: 'Rating berhasil diupdate' });
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengupdate rating', error: error.message });
  }
};

export const deleteRating = async (req, res) => {
  const id = req.params.id;
  try {
    const affectedRows = await RatingModel.deleteRating(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Rating tidak ditemukan' });
    }
    res.json({ message: 'Rating berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: 'Gagal menghapus rating', error: error.message });
  }
};