import { pool } from '../config/database.js';

export async function getAllProjects() {
  const [rows] = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
  return rows;
}

export async function getProjectsByEventId(eventId, limit = 12, offset = 0) {
  const [rows] = await pool.query(
    `SELECT * FROM projects 
    WHERE event_id = ? 
    ORDER BY created_at DESC 
    LIMIT ? OFFSET ?`,
    [eventId, limit, offset]
  );
  return rows;
}

export async function countProjectsByEventId(eventId) {
  const [rows] = await pool.query(
    `SELECT COUNT(*) as total FROM projects WHERE event_id = ?`,
    [eventId]
  );
  return rows[0].total;
}

export async function getProjectById(id) {
  const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
  return rows[0];
}

export async function createProject(data) {
  const {
    event_id,
    title,
    team_name,
    team_leader,
    description,
    owner_id,
    members_json,
    program_studi,
    semester,
    pamflet_url,
    category,
    tags_json,
    video_url,
    gallery_urls
  } = data;

  const [result] = await pool.query(
    `INSERT INTO projects
    (event_id, title, team_name, team_leader, description, owner_id, members_json, program_studi, semester, pamflet_url, category, tags_json, video_url, gallery_urls)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      event_id,
      title,
      team_name || null,
      team_leader || null,
      description || null,
      owner_id,
      members_json || null,
      program_studi || null,
      semester || null,
      pamflet_url || null,
      category || null,
      tags_json || null,
      video_url || null,
      gallery_urls || null
    ]
  );

  return result.insertId;
}

export async function updateProject(id, data) {
  const {
    event_id,
    title,
    team_name,
    team_leader,
    description,
    owner_id,
    members_json,
    program_studi,
    semester,
    pamflet_url,
    category,
    tags_json,
    video_url,
    gallery_urls
  } = data;

  const [result] = await pool.query(
    `UPDATE projects SET
      event_id = ?,
      title = ?,
      team_name = ?,
      team_leader = ?,
      description = ?,
      owner_id = ?,
      members_json = ?,
      program_studi = ?,
      semester = ?,
      pamflet_url = ?,
      category = ?,
      tags_json = ?,
      video_url = ?,
      gallery_urls = ?
    WHERE id = ?`,
    [
     event_id,
      title,
      team_name || null,
      team_leader || null,
      description || null,
      owner_id,
      members_json || null,
      program_studi || null,
      semester || null,
      pamflet_url || null,
      category || null,
      tags_json || null,
      video_url || null,
      gallery_urls || null,
      id
    ]
  );

  return result.affectedRows;
}


export async function deleteProject(id) {
  const [result] = await pool.query('DELETE FROM projects WHERE id = ?', [id]);
  return result.affectedRows;
}


export async function incrementProjectView(projectId, userId, ip) {
  let exists;

  if (userId) {
    [exists] = await pool.query(
      `SELECT id FROM project_views
       WHERE project_id = ?
       AND user_id = ?
       AND viewed_at >= (NOW() - INTERVAL 6 HOUR)
       LIMIT 1`,
      [projectId, userId]
    );
  } else {
    [exists] = await pool.query(
      `SELECT id FROM project_views
       WHERE project_id = ?
       AND ip_address = ?
       AND viewed_at >= (NOW() - INTERVAL 6 HOUR)
       LIMIT 1`,
      [projectId, ip]
    );
  }

  if (exists.length > 0) {
    return false;
  }

  await pool.query(
    `INSERT INTO project_views (project_id, user_id, ip_address)
     VALUES (?, ?, ?)`,
    [projectId, userId || null, ip]
  );

  await pool.query(
    `UPDATE projects
     SET views_count = views_count + 1
     WHERE id = ?`,
    [projectId]
  );

  return true;
}
