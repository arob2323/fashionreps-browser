const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, '../public')));

// Reddit proxy endpoint
app.get('/api/reddit', async (req, res) => {
  const { sort = 'hot', t = 'day', limit = 100, after = '' } = req.query;

  const validSorts = ['hot', 'new', 'top', 'rising'];
  if (!validSorts.includes(sort)) return res.status(400).json({ error: 'Invalid sort' });

  let url = `https://www.reddit.com/r/fashionreps/${sort}.json?limit=${limit}&raw_json=1`;
  if (sort === 'top') url += `&t=${t}`;
  if (after) url += `&after=${after}`;

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'fashionreps-browser/1.0',
        'Accept': 'application/json',
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: `Reddit returned ${response.status}` });
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Reddit fetch error:', err.message);
    res.status(500).json({ error: 'Failed to fetch from Reddit', detail: err.message });
  }
});

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`\n  fashionreps browser running at http://localhost:${PORT}\n`);
});
