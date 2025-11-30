const express = require('express');
const app = express();
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('cafeteria.db');

db.run(`CREATE TABLE IF NOT EXISTS menu (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT,
  precio REAL
)`);

app.get('/api/menu', (req, res) => {
  db.all("SELECT * FROM menu", [], (err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

app.post('/api/menu', (req, res) => {
  const {nombre, precio} = req.body;
  db.run("INSERT INTO menu (nombre, precio) VALUES (?, ?)", [nombre, precio], function(err){
    if (err) return res.status(500).json({error: err.message});
    res.json({id: this.lastID});
  });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log("Backend running on port " + PORT));
