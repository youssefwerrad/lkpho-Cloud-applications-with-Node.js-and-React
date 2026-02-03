const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const routes = require('./routes/users.js');

const app = express();
const PORT = 5000;

// Parse JSON bodies
app.use(express.json());

// Session middleware
app.use(session({ secret: "fingerprint", resave: true, saveUninitialized: true }));

// Login endpoint — MUST be BEFORE the /user auth middleware
app.post("/login", (req, res) => {
    const user = req.body.user;
    if (!user) {
        return res.status(404).json({ message: "Body Empty" });
    }

    // Generate JWT access token valid for 1 hour
    let accessToken = jwt.sign({
        data: user
    }, 'access', { expiresIn: 60 * 60 });

    // Store access token in session
    req.session.authorization = {
        accessToken
    };

    return res.status(200).send("User successfully logged in");
});

// Auth middleware — only protects /user routes
app.use("/user", (req, res, next) => {
    if (req.session.authorization) {
        let token = req.session.authorization['accessToken'];

        jwt.verify(token, "access", (err, decoded) => {
            if (!err) {
                req.user = decoded;
                next();
            } else {
                return res.status(403).json({ message: "User not authenticated" });
            }
        });
    } else {
        return res.status(403).json({ message: "User not logged in" });
    }
});

// User routes
app.use("/user", routes);

// Start server
app.listen(PORT, () => console.log("Server is running at port " + PORT));
