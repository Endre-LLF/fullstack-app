const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors({
    origin: 'http://www.myapplication-ve.com:5173'
}));
app.use(express.json());

// Sample users (in a real app, this would be in a database)
const users = [
    { email: 'user1@example.com', password: 'password123' },
    { email: 'user2@example.com', password: 'password123' },
    { email: 'user3@example.com', password: 'password123' }
];

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        res.json({ message: 'Login successful!' });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

app.get('/', (req, res) => {
    res.json({ message: 'Server is running!' });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
