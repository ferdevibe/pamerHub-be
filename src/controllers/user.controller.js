import { getUserProfile } from '../models/user.model.js';

export async function getUserProfileWithProjects(req, res) {
  try {
    const userId = req.user.id;

    const profile = await getUserProfile(userId);
    if (!profile) {
      return res.status(404).json({ message: 'User not found! please login' });
    }


    res.json({message: 'Login success',
      profile,
    });
  } catch (err) {
    console.error('Error fetching user profile and projects:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
}
