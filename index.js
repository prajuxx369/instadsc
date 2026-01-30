const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Set the view engine to ejs
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from the 'public' directory
// ⚡ Bolt: Cache static assets for 1 day (86400000ms) to reduce server load
app.use(express.static(path.join(__dirname, 'public'), { maxAge: 86400000 }));

// Route for the home page
app.get('/', (req, res) => {
  res.render('index');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
