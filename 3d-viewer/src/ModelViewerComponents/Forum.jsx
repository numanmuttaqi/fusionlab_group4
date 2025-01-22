/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */

import React, { useState } from "react";

// Main Forum Component
function Forum(props) {
  const [open, setOpen] = useState(false);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [newComments, setNewComments] = useState({}); // Track comments for each post
  const [globalLikes, setGlobalLikes] = useState(0);

  // Function to handle new post submission
  const handlePost = () => {
    if (newPost.trim() !== "") {
      setPosts([
        ...posts,
        { text: newPost, likes: 0, comments: [] }, // New post structure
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

  // Function to handle comment submission
  const handleComment = (index) => {
    if (newComments[index]?.trim()) {
      const updatedPosts = [...posts];
      updatedPosts[index].comments.push(newComments[index]);
      setPosts(updatedPosts);
      setNewComments({ ...newComments, [index]: "" });
    }
  };

    // Function to handle global like
    const handleGlobalLike = () => {
      const updatedLikes = globalLikes + 1;
      setGlobalLikes(updatedLikes);
      localStorage.setItem("globalLikes", updatedLikes); 
    };

  return (
    <div className="forum">
      <a
        href="#"
        className="forum-button"
        onClick={(e) => {
          e.preventDefault();
          setOpen(!open);
        }}
      >
        FORUM
      </a>
  
      {open && (
        <div className="forum-popup">
          <h2>Citizen Forum</h2>
  
         {/* Section for Like and Comment count */}
         <div className="forum-stats">
            <div className="stat-item" onClick={handleGlobalLike} style={{ cursor: "pointer" }}>
              <span className="icon">❤️</span> {globalLikes}
            </div>
            <div className="stat-item">
              <span className="icon">💬</span> {posts.length}
            </div>
          </div>

          {/* Posts Section */}
          <div className="forum-content">
            <div className="forum-posts">
              {posts.map((post, index) => (
                <div key={index} className="post">
                  <p>{post.text}</p>
                   {/* Like button replaced with love icon */}
                  <div className="post-stats">
                    <span 
                      className="icon love-icon" 
                      onClick={() => handleLike(index)} 
                      style={{ cursor: "pointer" }}
                    >
                      ❤️
                    </span>
                    <span className="like-count">{post.likes}</span>
                  </div>
                  <div className="comments-section">
                    <h4>Comments</h4>
                    {post.comments.length > 0 ? (
                      post.comments.map((comment, i) => <p key={i}>- {comment}</p>)
                    ) : (
                      <p>No comments yet</p>
                    )}
                    <input
                      type="text"
                      placeholder="Add a comment ..."
                      value={newComments[index] || ""}
                      onChange={(e) =>
                        setNewComments({ ...newComments, [index]: e.target.value })
                      }
                    />
                    <button onClick={() => handleComment(index)}>Post</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
  
          {/* Form input new post */}
          <div className="new-post">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share your idea with us!"
            ></textarea>
            <button className="post-btn" onClick={handlePost}>
              POST
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Forum;