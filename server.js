const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Gur@2005', 
    database: 'UniversityDB'
});

db.connect(err => {
    if (err) console.error('❌ Connection Failed: ' + err.message);
    else console.log('✅ Connected to University Database');
});

// Fetch Analytics (Using the VIEW)
app.get('/api/analytics', (req, res) => {
    db.query("SELECT * FROM StudentSummary", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Register Student (DML - INSERT)
app.post('/api/students', (req, res) => {
    const { roll_no, name, email, age, dept_id, fees } = req.body;
    const sql = "INSERT INTO Students VALUES (?, ?, ?, ?, ?, ?)";
    db.query(sql, [roll_no, name, email, age, dept_id, fees], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Student Registered Successfully!" });
    });
});

// Update Fees (DML - UPDATE)
app.put('/api/students/pay', (req, res) => {
    const { roll_no, amount } = req.body;
    db.query("UPDATE Students SET fees_paid = fees_paid + ? WHERE roll_no = ?", [amount, roll_no], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Payment updated!" });
    });
});

app.listen(3000, () => console.log('🚀 University Server running on port 3000'));
