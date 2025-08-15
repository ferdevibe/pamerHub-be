import { pool } from '../config/database.js';

export async function getAllEvents() {
  const [rows] = await pool.query('SELECT * FROM events ORDER BY date DESC');
  return rows;
}

export const getActiveEvents = async () => {
  const [rows] = await pool.query(
    `SELECT * FROM events 
     WHERE status IN ('upcoming', 'ongoing')
     ORDER BY date ASC`
  );
  return rows;
};

export async function createEvent(data) {
  const {
    title,
    description,
    date,
    program_studi,
    file_url,
    location,
    status = 'upcoming'
  } = data;

  const [result] = await pool.query(
    `INSERT INTO events 
     (title, description, date, program_studi, file_url, location, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
    [title, description, date, program_studi, file_url, location, status]
  );

  return result.insertId;
}


export async function getEventById(id) {
  const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [id]);
  return rows[0];
}

export async function updateEvent(id, data) {
  const {
    title,
    description,
    date,
    program_studi,
    file_url,
    location,
    status
  } = data;

  const [result] = await pool.query(
    `UPDATE events SET
      title = ?, 
      description = ?, 
      date = ?, 
      program_studi = ?, 
      file_url = ?, 
      location = ?, 
      status = ?
    WHERE id = ?`,
    [title, description, date, program_studi, file_url, location, status, id]
  );
  return result.affectedRows;
}

export async function deleteEvent(id) {
  const [result] = await pool.query('DELETE FROM events WHERE id = ?', [id]);
  return result.affectedRows;
}

