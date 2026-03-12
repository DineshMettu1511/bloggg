// backend/server.js
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const postsRouter = require("./routes/posts");

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use("/posts", postsRouter);

// Root Route
app.get("/", (req, res) => {
    res.json({ message: "Blog API is running" });
});

// Centralized Error Handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: "Something went wrong!",
        error: process.env.NODE_ENV === "production" ? {} : err.message
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});