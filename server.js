const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const dotenv = require('dotenv');
const multer = require('multer');
const axios = require('axios');

dotenv.config();

const app = express();

// PostgreSQL Connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '10mb' }));

// File Upload Setup
const upload = multer({ storage: multer.memoryStorage() });

// ==================== MANDANTEN ====================

// Get all mandanten
app.get('/api/mandanten', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM mandanten ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch mandanten' });
  }
});

// Create mandant
app.post('/api/mandanten', async (req, res) => {
  const { name, email, phone } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO mandanten (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
      [name, email, phone]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create mandant' });
  }
});

// Update mandant
app.put('/api/mandanten/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;
  try {
    const result = await pool.query(
      'UPDATE mandanten SET name=$1, email=$2, phone=$3 WHERE id=$4 RETURNING *',
      [name, email, phone, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update mandant' });
  }
});

// Delete mandant
app.delete('/api/mandanten/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM mandanten WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete mandant' });
  }
});

// Count mandanten
app.get('/api/mandanten/count', async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) as count FROM mandanten');
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to count' });
  }
});

// ==================== AKTEN ====================

// Get all akten
app.get('/api/akten', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM akten ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch akten' });
  }
});

// Create akten
app.post('/api/akten', async (req, res) => {
  const { mandant_id, title, status, urgency } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO akten (mandant_id, title, status, urgency) VALUES ($1, $2, $3, $4) RETURNING *',
      [mandant_id, title, status, urgency]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create akten' });
  }
});

// Get urgent akten
app.get('/api/akten/urgent', async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) as count FROM akten WHERE urgency >= 3');
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch urgent' });
  }
});

// Count akten
app.get('/api/akten/count', async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) as count FROM akten');
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to count' });
  }
});

// ==================== BELGELER ====================

// Get all belgeler
app.get('/api/belgeler', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM belgeler ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch belgeler' });
  }
});

// Upload belgeler with Gemini analysis
app.post('/api/belgeler/upload', upload.single('file'), async (req, res) => {
  const { akten_id } = req.body;
  const file = req.file;

  if (!file || !akten_id) {
    return res.status(400).json({ error: 'Missing file or akten_id' });
  }

  try {
    // Call Gemini API for analysis
    const geminiResponse = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `Analyze this legal document and extract: 
                1) Key legal issues (Türkçe/Deutsch)
                2) Important deadlines/dates
                3) Short summary
                
                Document: ${file.buffer.toString('utf-8')}`
              }
            ]
          }
        ]
      }
    );

    const analysis = geminiResponse.data.candidates[0].content.parts[0].text;

    // Insert into database
    const result = await pool.query(
      'INSERT INTO belgeler (akten_id, filename, file_path, ai_analysis, extracted_deadlines) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [akten_id, file.originalname, `/uploads/${file.filename}`, analysis, 'Extracted from analysis']
    );

    res.json({ success: true, document: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Delete belgeler
app.delete('/api/belgeler/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM belgeler WHERE id=$1', [id]);
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete' });
  }
});

// Count belgeler
app.get('/api/belgeler/count', async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) as count FROM belgeler');
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to count' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('/', (req, res) => {
  res.json({ message: 'LexAuto API running' });
});
