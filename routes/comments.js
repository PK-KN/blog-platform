const express = require("express");
const jwt = require("jsonwebtoken");

const Comment = require("../models/Comment");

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

/* -------------------- Get Comments for a Post -------------------- */
router.get("/:postId", async (req, res) => {
    try {
        const comments = await Comment.find({
            postId: req.params.postId,
        }).populate("userId", "username");

        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

/* -------------------- Add Comment -------------------- */
router.post("/", auth, async (req, res) => {
    try {
        const { text, postId } = req.body;

        if (!text || !postId) {
            return res
                .status(400)
                .json({ message: "Text and Post ID are required." });
        }

        const comment = new Comment({
            text,
            postId,
            userId: req.user.id,
        });

        await comment.save();

        res.status(201).json({
            message: "Comment added successfully.",
            comment,
        });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

/* -------------------- Delete Comment -------------------- */
router.delete("/:id", auth, async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found.",
            });
        }

        if (comment.userId.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Unauthorized.",
            });
        }

        await comment.deleteOne();

        res.json({
            message: "Comment deleted successfully.",
        });
    } catch (err) {
        res.status(500).json({
            message: "Server Error",
        });
    }
});

module.exports = router;