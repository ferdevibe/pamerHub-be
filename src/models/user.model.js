import { pool } from '../config/database.js';

export async function getUserProfile(userId) {
  const [rows] = await pool.query(
    `SELECT 
      u.name,
      u.email,
      u.avatar_url,
      u.role,
      p.title,
      p.description,
      p.program_studi,
      p.pamflet_url,
      p.category,
      p.views_count,
      p.created_at
    FROM users u
    LEFT JOIN projects p ON p.owner_id = u.id
    WHERE u.id = ?
    ORDER BY p.created_at DESC`,
    [userId]
  );

  if (rows.length === 0) {
    return null;
  }


  const user = {
    id: rows[0].user_id,
    name: rows[0].name,
    email: rows[0].email,
    avatar_url: rows[0].avatar_url,
    role: rows[0].role,
    total_projects: rows.filter(r => r.project_id !== null).length,
    projects: rows
      .filter(r => r.project_id !== null)
      .map(r => ({
        id: r.project_id,
        title: r.title,
        description: r.description,
        program_studi: r.program_studi,
        pamflet_url: r.pamflet_url,
        category: r.category,
        views_count: r.views_count,
        created_at: r.created_at
      }))
  };

  return user;
}
