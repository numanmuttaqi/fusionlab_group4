const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5001;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
const mongoURI =
  "mongodb+srv://FusionLabGroup4:idxWYwvX7dSlTHeq@fusionlab.gttqc.mongodb.net/FusionLab?retryWrites=true&w=majority";

mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Successfully connected to MongoDB!"))
  .catch((error) => console.log("❌ Error connecting to MongoDB:", error));

// Define Schema
const commentSchema = new mongoose.Schema({
  text: String,
});

const postSchema = new mongoose.Schema({
  text: String,
  likes: { type: Number, default: 0 },
  comments: [commentSchema],
});

const Post = mongoose.model("Post", postSchema);

// 📌 **GET all posts**
app.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching posts" });
  }
});

// 📌 **POST new post**
app.post("/posts", async (req, res) => {
  try {
    const newPost = new Post({ text: req.body.text });
    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    res.status(400).json({ message: "Error saving post" });
  }
});

// 📌 **POST like a post**
app.post("/posts/:id/like", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.likes += 1;
    await post.save();
    res.status(200).json(post);
  } catch (error) {
    res.status(400).json({ message: "Error liking post" });
  }
});

// 📌 **POST add a comment**
app.post("/posts/:id/comments", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ text: req.body.comment });
    await post.save();
    res.status(200).json(post);
  } catch (error) {
    res.status(400).json({ message: "Error adding comment" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
