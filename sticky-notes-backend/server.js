const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors()); // Allows React to connect
app.use(express.json()); // Allows us to read JSON data from React

// 1. Connect to the "Kitchen" (Database)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '@Gost2.1', // Put your MySQL password here!
    database: 'sticky_notes_db'
});

// 2. The "GET" Route - Fetching notes for React
app.get('/notes', (req, res) => {
    const sql = "SELECT * FROM notes";
    db.query(sql, (err, data) => {
        if (err) return res.json(err);
        return res.json(data);
    });
});

// 3. The "POST" Route - Saving a new note from React
app.post('/notes', (req, res) => {
    const sql = "INSERT INTO notes (content) VALUES (?)";
    const values = [req.body.content];
    
    db.query(sql, values, (err, data) => {
        if (err) return res.json(err);
        return res.json("Note added successfully!");
    });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000...");
});