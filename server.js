const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const GAME_ROOT = path.join(__dirname, 'Roadster_Open_World_Unity_Bundle', 'Roadster_Open_World_Game');
const WEB_DIR = path.join(GAME_ROOT, 'web');
const DIST_DIR = path.join(GAME_ROOT, 'dist');
const SERVE_DIR = fs.existsSync(path.join(WEB_DIR, 'index.html')) ? WEB_DIR : DIST_DIR;

app.use(express.static(SERVE_DIR));

app.get('*', (req, res) => {
  res.sendFile(path.join(SERVE_DIR, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Roadster Open World running at http://${HOST}:${PORT}`);
});
