const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const aiLogic = require('./aiLogic');   
const safety = require('./safety');     

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());


app.use(bodyParser.json());


app.use('/images', express.static(path.join(__dirname, '..', 'frontend', 'images')));


const mobiles = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'mobiles.json')));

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


app.get('/api/search', async (req, res) => {
  try {
    const query = req.query.query;
    if (!query) return res.status(400).json([]);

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


app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// Start server
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
