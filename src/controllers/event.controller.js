import * as EventModel from '../models/event.model.js';

export const getAllEvents = async (req, res) => {
  try {
    const events = await EventModel.getAllEvents();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data event', error: error.message });
  }
};


export const listActiveEvents = async (req, res) => {
  try {
    const events = await EventModel.getActiveEvents();
    res.status(200).json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengambil data event' });
  }
};


export const createEvent = async (req, res) => {
  const { title, date, program_studi, status } = req.body;

  if (!title || !date || !program_studi) {
    return res.status(400).json({ message: 'Field title, date, dan program_studi wajib diisi' });
  }

  if (status && !['upcoming', 'ongoing', 'finished'].includes(status)) {
    return res.status(400).json({ message: 'Status tidak valid' });
  }

  try {
    const eventId = await EventModel.createEvent(req.body);
    res.status(201).json({ message: 'Event berhasil dibuat', eventId });
  } catch (error) {
    res.status(500).json({ message: 'Gagal membuat event', error: error.message });
  }
};


export const updateEvent = async (req, res) => {
  const id = req.params.id;
  const { title, date, program_studi, status } = req.body;

  if (!title || !date || !program_studi) {
    return res.status(400).json({ message: 'Field title, date, dan program_studi wajib diisi' });
  }

  if (status && !['upcoming', 'ongoing', 'finished'].includes(status)) {
    return res.status(400).json({ message: 'Status tidak valid' });
  }

  try {
    const affectedRows = await EventModel.updateEvent(id, req.body);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Event tidak ditemukan' });
    }
    res.json({ message: 'Event berhasil diupdate' });
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengupdate event', error: error.message });
  }
};


export const deleteEvent = async (req, res) => {
  const id = req.params.id;
  try {
    const affectedRows = await EventModel.deleteEvent(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Event tidak ditemukan' });
    }
    res.json({ message: 'Event berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: 'Gagal menghapus event', error: error.message });
  }
};