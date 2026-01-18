const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // Your MySQL username
  password: '',       // Your MySQL password
  database: 'hostel'  // Your database name
});

// Connect to MySQL
db.connect(err => {
  if (err) console.log('DB connection error:', err);
  else console.log('Connected to MySQL');
});

// -------- LOGIN API (Plain Text Password) --------
app.post('/login', (req, res) => {
  const { email, password, role } = req.body;

  const query = 'SELECT * FROM users WHERE email = ? AND role = ?';
  db.query(query, [email, role], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error' });

    if (results.length === 0) 
      return res.status(401).json({ success: false, message: 'User not found' });

    const user = results[0];

    // Plain text password check
    if (password !== user.password) {
      return res.status(401).json({ success: false, message: 'Wrong password' });
    }

    res.json({ success: true, message: 'Login successful', role: user.role });
  });
});

// Optional: You can remove /register API since plain text passwords can be added directly in PHPMyAdmin

// Start server
app.listen(5000, () => {
  console.log('Server running at http://localhost:5000');
});
