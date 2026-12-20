const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
let users = []

app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'exp-2_login-autho-frontend.html'));
});
app.post('/register', (req, res) => {
const { username, password } = req.body;

if (!username || !password) {
return res.status(400).send('Please enter username and password');
}
const existingUser = users.find(u => u.username === username);

if (existingUser) {
return res.status(409).send('Username already exists');
}

users.push({ username, password });

res.send('User registered successfully!');
});

// Login user
app.post('/login', (req, res) => {
const { username, password } = req.body;

const user = users.find(
u => u.username === username && u.password === password
);

if (user) {
res.send('Login successful!');
} else {
res.status(401).send('Invalid username or password');
}
});

// Handle invalid JSON and other errors
app.use((err, req, res, next) => {
if (err instanceof SyntaxError && err.status === 400) {
return res.status(400).send('Invalid JSON data');
}

res.status(500).send('Server error'); });

// Start server
app.listen(3000, () => {
console.log('Server running at http://localhost:3000');
});

