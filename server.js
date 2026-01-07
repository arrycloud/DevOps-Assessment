const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Mock Data
const roles = ['Admin', 'User', 'Guest'];
const features = ['Analytics', 'Reports', 'Notifications'];
const plans = ['Free', 'Premium', 'Enterprise'];

// API Routes
app.get('/roles', (req, res) => res.json(roles));
app.get('/features', (req, res) => res.json(features));
app.get('/plans', (req, res) => res.json(plans));

app.post('/login', (req, res) => {
    const { username, password, role, selectedFeatures, plan } = req.body;
    
    if (username && password) {
        res.status(200).json({
            message: 'Login successful',
            user: { username, role, selectedFeatures, plan }
        });
    } else {
        res.status(400).json({ message: 'Username and password are required' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
