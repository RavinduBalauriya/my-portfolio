const express = require('express');
const app = express();
const path = require('path');

// Port 3000 use karanawa
const PORT = 3000;

// HTML file eka pennanna
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});