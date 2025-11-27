const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const aiLogic = require('./aiLogic');   // your AI response logic
const safety = require('./safety');     // your safety filter

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS so frontend (Vite on 5173) can communicate
app.use(cors());

// Body parser for JSON requests
app.use(bodyParser.json());

// Serve frontend static files
app.use('/images', express.static(path.join(__dirname, '..', 'frontend', 'images')));

// Load mobiles.json for search
const mobiles = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'mobiles.json')));

/**
 * Chat API
 * POST /api/chat
 * Body: { query: "user question" }
 */
app.post('/api/chat', async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: 'No query provided' });

    // Safety filter
    const safe = safety.check(query);
    if (!safe.ok) return res.json({ reply: safe.reply });

    // Get AI response
    const response = await aiLogic.getResponse(query);
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

/**
 * Search API
 * GET /api/search?query=...
 */
app.get('/api/search', async (req, res) => {
  try {
    const query = req.query.query;
    if (!query) return res.status(400).json([]);

    // Filter mobiles based on query (match name or brand)
    const results = mobiles.filter(
      m => m.name.toLowerCase().includes(query.toLowerCase()) || 
           m.brand.toLowerCase().includes(query.toLowerCase())
    );

    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});

// SPA fallback - serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// Start server
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
