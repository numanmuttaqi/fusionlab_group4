// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const app = express();
// const PORT = 5001;

// // Middleware
// app.use(express.json());
// app.use(cors());

// // MongoDB Connection
// const mongoURI =
//   "mongodb+srv://FusionLabGroup4:idxWYwvX7dSlTHeq@fusionlab.gttqc.mongodb.net/FusionLab?retryWrites=true&w=majority";

// mongoose
//   .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("✅ Successfully connected to MongoDB!"))
//   .catch((error) => console.log("❌ Error connecting to MongoDB:", error));

// // Define Schema
// const commentSchema = new mongoose.Schema({
//   text: String,
// });

// const postSchema = new mongoose.Schema({
//   text: String,
//   likes: { type: Number, default: 0 },
//   comments: [commentSchema],
// });

// const Post = mongoose.model("Post", postSchema);

// // 📌 **GET all posts**
// app.get("/posts", async (req, res) => {
//   try {
//     const posts = await Post.find();
//     res.json(posts);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching posts" });
//   }
// });

// // 📌 **POST new post**
// app.post("/posts", async (req, res) => {
//   try {
//     const newPost = new Post({ text: req.body.text });
//     await newPost.save();
//     res.status(201).json(newPost);
//   } catch (error) {
//     res.status(400).json({ message: "Error saving post" });
//   }
// });

// // 📌 **POST like a post**
// app.post("/posts/:id/like", async (req, res) => {
//   try {
//     const post = await Post.findById(req.params.id);
//     if (!post) return res.status(404).json({ message: "Post not found" });

//     post.likes += 1;
//     await post.save();
//     res.status(200).json(post);
//   } catch (error) {
//     res.status(400).json({ message: "Error liking post" });
//   }
// });

// // 📌 **POST add a comment**
// app.post("/posts/:id/comments", async (req, res) => {
//   try {
//     const post = await Post.findById(req.params.id);
//     if (!post) return res.status(404).json({ message: "Post not found" });

//     post.comments.push({ text: req.body.comment });
//     await post.save();
//     res.status(200).json(post);
//   } catch (error) {
//     res.status(400).json({ message: "Error adding comment" });
//   }
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server is running on port ${PORT}`);
// });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5001;

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: "https://wonderful-beach-0e5772e10.4.azurestaticapps.net/",
  })
);

// MongoDB Connection
const mongoURI =
  "mongodb+srv://FusionLabGroup4:idxWYwvX7dSlTHeq@fusionlab.gttqc.mongodb.net/FusionLab?retryWrites=true&w=majority";

mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Successfully connected to MongoDB!"))
  .catch((error) => console.log("❌ Error connecting to MongoDB:", error));

// 📌 **Define Schemas**
const commentSchema = new mongoose.Schema({
  text: String,
});

const postSchema = new mongoose.Schema({
  text: String,
  likes: { type: Number, default: 0 },
  comments: [commentSchema],
});

const globalLikesSchema = new mongoose.Schema({
  count: { type: Number, default: 0 },
});

// 📌 **Create Models**
const Post = mongoose.model("Post", postSchema);
const GlobalLikes = mongoose.model("GlobalLikes", globalLikesSchema);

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

// 📌 **GET global likes**
app.get("/global-likes", async (req, res) => {
  try {
    let globalLikes = await GlobalLikes.findOne();
    if (!globalLikes) {
      globalLikes = new GlobalLikes({ count: 0 });
      await globalLikes.save();
    }
    res.json({ likes: globalLikes.count });
  } catch (error) {
    res.status(500).json({ message: "Error fetching global likes" });
  }
});

// 📌 **POST increase global likes**
app.post("/global-likes", async (req, res) => {
  try {
    let globalLikes = await GlobalLikes.findOne();
    if (!globalLikes) {
      globalLikes = new GlobalLikes({ count: 0 });
    }

    globalLikes.count += 1;
    await globalLikes.save();

    res.json({ likes: globalLikes.count });
  } catch (error) {
    res.status(500).json({ message: "Error updating global likes" });
  }
});

// 📌 **Start server**
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
