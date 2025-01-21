/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */

import React, { useState } from "react";

// Main Forum Component
function Forum(props) {
  const [open, setOpen] = useState(false);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [newComment, setComment] = useState("");

  // Function to handle new post submission
  const handlePost = () => {
    if (newPost.trim() !== "") {
      setPosts([
        ...posts,
        {text: newPost, likes: 0, comments: []}, // New post structure
      ]);
      setNewPost(""); // Clear the input field
    }
  };

  // Function to handle likes
  const handleLike = (index) => {
    const updatedPosts = [...posts];
    updatedPosts[index].likes += 1;
    setPosts(updatedPosts);
  };

  // Function to handle comments
  const handleComment = (index, comment) => {
    if (comment.trim() !== "") {
      const updatedPosts = [...posts];
      updatedPost[index].comments.push(comment);
      setPosts(updatedPosts);
      setComment("");
    }
  };

  return (
    <div className="forum">
      <a href="#" className="forum-button" onClick={(e) => {
        e.preventDefault(); // prevent the default link behaviour
        setOpen(!open);
      }}>
        FORUM
      </a>
      {open && (
        <div className="forum-popup">
          <h2>Citizen Forum</h2>

          {/* Input for new post */}
          <div className="new-post">
            <textarea value={newPost} onChange={(e) => setNewPost(e.target.value)} placeholder="Share your idea with us!"
            ></textarea>
            <button onClick={handlePost}>Post</button>
          </div>

          {/* Display all posts */}
          <div className="posts">
            {posts.map((post, index) => (
              <div key={index} className="post">
                <p>{post.text}</p>
                <div className="post-actions">
                  <button onClick={() => handleLike(index)}>
                    Like ({post.likes})
                  </button>
                  <div className="comments-section">
                    <h4>Comments</h4>
                    {post.comments.map((comment, i) => (
                      <p key={i}>- {comment}</p>
                    ))}
                    <input
                    type="text"
                    placeholder="Add a comment ..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleComment(index, e.target.value);
                        e.target.value = ""; // Clear the comment input
                      }
                    }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
     </div>
  );
}

export default Forum;
