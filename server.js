const port = 3001;  
const express = require('express');
const path = require('path'); 
const app = express();

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/hello', (req, res) => {
    const userName = req.query.name || 'User';
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="card">
                <h1>Hello, ${userName}!</h1>
                <a href="/" class="back-btn">Go Back</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}\n`);
});