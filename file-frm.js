const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.get('/api/credentials', async (req, res) => {
  const { url } = req.query;
  try {
    // Replace this with your AI model logic to fetch credentials
    const credentials = [
      { username: 'admin', password: 'admin123' },
      { username: 'user1', password: 'pass123' },
      // Add more mock data as needed
    ];
    res.json(credentials);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch credentials' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});