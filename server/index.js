import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import db from './database.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// --- Auth Routes ---

// Login / Register (Simplified for MVP)
app.post('/api/login', (req, res) => {
  const { mobile } = req.body;
  if (!mobile) return res.status(400).json({ error: 'Mobile number required' });

  try {
    // Check if user exists
    let user = db.prepare('SELECT * FROM users WHERE mobile = ?').get(mobile);

    // If not, create new user
    if (!user) {
      const info = db.prepare('INSERT INTO users (mobile) VALUES (?)').run(mobile);
      user = { id: info.lastInsertRowid, mobile };
    }

    res.json({ success: true, user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database error' });
  }
});

// --- History Routes ---

// Get History for a user
app.get('/api/history', (req, res) => {
  const userId = req.headers['x-user-id'];
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const history = db.prepare('SELECT * FROM history WHERE user_id = ? ORDER BY id DESC').all(userId);
    
    // Parse JSON strings back to objects
    const parsedHistory = history.map(h => ({
      id: h.id,
      timestamp: h.created_at,
      farmerName: h.farmer_name,
      data: JSON.parse(h.full_data),
      images: [] // Images stripped in DB, keeping empty array for frontend compatibility
    }));

    res.json(parsedHistory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// Save Diagnosis
app.post('/api/history', (req, res) => {
  const userId = req.headers['x-user-id'];
  const { farmerName, data } = req.body;

  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const stmt = db.prepare(`
      INSERT INTO history (user_id, farmer_name, issue_name, symptoms, full_data)
      VALUES (?, ?, ?, ?, ?)
    `);

    // We strip images from 'data' before saving to DB to save space, assuming 'data' contains the full diagnosis object
    const symptomsStr = data.symptoms_list ? data.symptoms_list.join(', ') : '';
    
    const info = stmt.run(
      userId, 
      farmerName || null, 
      data.issue_name, 
      symptomsStr, 
      JSON.stringify(data)
    );

    res.json({ success: true, id: info.lastInsertRowid });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to save history' });
  }
});

// Delete History Item
app.delete('/api/history/:id', (req, res) => {
  const userId = req.headers['x-user-id'];
  const historyId = req.params.id;

  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const info = db.prepare('DELETE FROM history WHERE id = ? AND user_id = ?').run(historyId, userId);
    if (info.changes > 0) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});