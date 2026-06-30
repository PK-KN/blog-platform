const express = require("express");
const jwt = require("jsonwebtoken");

const Post = require("../models/Post");

const router = express.Router();

/* -------------------- JWT Middleware -------------------- */
function auth(req, res, next) {
    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({ message: "Access denied." });
    }

    const token = header.split(" ")[1];

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(401).json({ message: "Invalid token." });
    }
}

/* -------------------- Get All Posts -------------------- */
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find().populate("author", "username");

        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

/* -------------------- Create Post -------------------- */
router.post("/", auth, async (req, res) => {
    try {
        const { title, content } = req.body;

        const post = new Post({
            title,
            content,
            author: req.user.id,
        });

        await post.save();

        res.status(201).json({
            message: "Post created successfully.",
            post,
        });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

/* -------------------- Update Post -------------------- */
router.put("/:id", auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: "Post not found." });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized." });
        }

        post.title = req.body.title || post.title;
        post.content = req.body.content || post.content;

        await post.save();

        res.json({
            message: "Post updated successfully.",
            post,
        });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

/* -------------------- Delete Post -------------------- */
router.delete("/:id", auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: "Post not found." });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized." });
        }

        await post.deleteOne();

        res.json({
            message: "Post deleted successfully.",
        });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;