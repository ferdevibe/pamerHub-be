import { pool } from '../config/database.js';

export async function getRatingsByProject(project_id) {
  const [rows] = await pool.query(
    `SELECT 
      r.score,
      r.comment,
      r.created_at,
      u.name AS user_name,
      u.avatar_url AS user_avatar
    FROM ratings r
    JOIN users u ON r.user_id = u.id
    WHERE r.project_id = ?
    ORDER BY r.created_at DESC`,
    [project_id]
  );
  return rows;
}


export async function getAverageRatingByProject(project_id) {
  const [rows] = await pool.query(
    `SELECT 
      AVG(score) AS average_score,
      COUNT(*) AS total_reviews
      FROM ratings
      WHERE project_id = ?`,
    [project_id]
  );
  return rows[0];
}

export async function createRating(data) {
  const { project_id, user_id, score, comment } = data;
  const [result] = await pool.query(
    `INSERT INTO ratings (project_id, user_id, score, comment, created_at)
    VALUES (?, ?, ?, ?, NOW())`,
    [project_id, user_id, score, comment || null]
  );
  return result.insertId;
}

export async function updateRating(id, data) {
  const { score, comment } = data;
  const [result] = await pool.query(
    `UPDATE ratings SET score = ?, comment = ? WHERE id = ?`,
    [score, comment || null, id]
  );
  return result.affectedRows;
}

export async function deleteRating(id) {
  const [result] = await pool.query('DELETE FROM ratings WHERE id = ?', [id]);
  return result.affectedRows;
}
