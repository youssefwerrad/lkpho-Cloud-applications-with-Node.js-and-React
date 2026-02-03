const express = require('express');
const routes = require('./routes/users.js');

const app = express();
const PORT = 5000;

// Parse JSON bodies
app.use(express.json());

// User routes
app.use("/user", routes);

// Start server
app.listen(PORT, () => console.log("Server is running at port " + PORT));
