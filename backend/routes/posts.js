// backend/routes/posts.js
const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const dataPath = path.join(__dirname, "../data/posts.json");

// Utility functions
function readPosts() {
    const data = fs.readFileSync(dataPath);
    return JSON.parse(data);
}

function writePosts(posts) {
    fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2));
}

// GET all posts
router.get("/", (req, res) => {
    const posts = readPosts();
    res.json(posts);
});

// SEARCH posts (must be defined BEFORE /:id to avoid being captured as an id param)
router.get("/search", (req, res) => {
    const q = req.query.q;

    if (!q) return res.status(400).json({ message: "Query parameter 'q' is required" });

    const posts = readPosts();

    const results = posts.filter(
        p =>
            p.title.toLowerCase().includes(q.toLowerCase()) ||
            p.content.toLowerCase().includes(q.toLowerCase())
    );

    res.json(results);
});

// GET single post
router.get("/:id", (req, res) => {
    const posts = readPosts();
    const post = posts.find(p => p.id == req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json(post);
});

// CREATE post
router.post("/", (req, res) => {
    const { title, author, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ message: "Title and content are required" });
    }

    const posts = readPosts();

    const newPost = {
        id: Date.now(),
        title,
        author: author || "Anonymous",
        content,
        createdAt: new Date(),
        likes: 0,
        comments: []
    };

    posts.push(newPost);
    writePosts(posts);

    res.status(201).json(newPost);
});

// UPDATE post
router.put("/:id", (req, res) => {
    const { title, author, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ message: "Title and content are required" });
    }

    const posts = readPosts();

    const index = posts.findIndex(p => p.id == req.params.id);

    if (index === -1) return res.status(404).json({ message: "Post not found" });

    posts[index] = {
        ...posts[index],
        title,
        author: author || posts[index].author,
        content
    };

    writePosts(posts);

    res.json(posts[index]);
});

// DELETE post
router.delete("/:id", (req, res) => {
    let posts = readPosts();

    posts = posts.filter(p => p.id != req.params.id);

    writePosts(posts);

    res.json({ message: "Post deleted" });
});

// LIKE a post
router.post("/:id/like", (req, res) => {
    const posts = readPosts();
    const index = posts.findIndex(p => p.id == req.params.id);

    if (index === -1) return res.status(404).json({ message: "Post not found" });

    posts[index].likes = (posts[index].likes || 0) + 1;
    writePosts(posts);

    res.json({ likes: posts[index].likes });
});

// UNLIKE a post
router.post("/:id/unlike", (req, res) => {
    const posts = readPosts();
    const index = posts.findIndex(p => p.id == req.params.id);

    if (index === -1) return res.status(404).json({ message: "Post not found" });

    posts[index].likes = Math.max(0, (posts[index].likes || 0) - 1);
    writePosts(posts);

    res.json({ likes: posts[index].likes });
});

// ADD a comment to a post
router.post("/:id/comments", (req, res) => {
    const { author, text } = req.body;

    if (!text) {
        return res.status(400).json({ message: "Comment text is required" });
    }

    const posts = readPosts();
    const index = posts.findIndex(p => p.id == req.params.id);

    if (index === -1) return res.status(404).json({ message: "Post not found" });

    const comment = {
        id: Date.now(),
        author: author || "Anonymous",
        text,
        createdAt: new Date()
    };

    if (!posts[index].comments) posts[index].comments = [];
    posts[index].comments.push(comment);
    writePosts(posts);

    res.status(201).json(comment);
});

// DELETE a comment from a post
router.delete("/:id/comments/:commentId", (req, res) => {
    const posts = readPosts();
    const index = posts.findIndex(p => p.id == req.params.id);

    if (index === -1) return res.status(404).json({ message: "Post not found" });

    if (!posts[index].comments) {
        return res.status(404).json({ message: "Comment not found" });
    }

    const commentIndex = posts[index].comments.findIndex(c => c.id == req.params.commentId);

    if (commentIndex === -1) return res.status(404).json({ message: "Comment not found" });

    posts[index].comments.splice(commentIndex, 1);
    writePosts(posts);

    res.json({ message: "Comment deleted" });
});

module.exports = router;