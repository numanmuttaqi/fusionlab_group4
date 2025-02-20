import axios from "axios";
import React, { useState, useEffect } from "react";

const URL_API =
  "https://fusionlab-backend-hjcxbvakcrcwdsej.germanywestcentral-01.azurewebsites.net";

function Forum() {
  const [open, setOpen] = useState(false);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [newComments, setNewComments] = useState({});
  const [globalLikes, setGlobalLikes] = useState(0);

  // ✅ Fetch posts from backend
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get(`${URL_API}/posts`);
        setPosts(response.data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };

    fetchPosts();
  }, []);

  // ✅ Fetch global likes when the forum loads
  useEffect(() => {
    const fetchGlobalLikes = async () => {
      try {
        const response = await axios.get(`${URL_API}/global-likes`);
        setGlobalLikes(response.data.likes);
      } catch (error) {
        console.error("Error fetching global likes:", error);
      }
    };

    fetchGlobalLikes();
  }, []);

  // ✅ Handle new post submission
  const handlePost = async () => {
    if (newPost.trim() !== "") {
      try {
        const response = await axios.post(`${URL_API}/posts`, {
          text: newPost,
        });
        setPosts([...posts, response.data]);
        setNewPost(""); // Clear the input field
      } catch (error) {
        console.error("Error adding post:", error);
      }
    }
  };

  // ✅ Handle liking a post
  const handleLike = async (index) => {
    const postId = posts[index]._id;
    try {
      const response = await axios.post(`${URL_API}/posts/${postId}/like`);
      const updatedPosts = [...posts];
      updatedPosts[index] = response.data;
      setPosts(updatedPosts);
    } catch (error) {
      console.error("Error liking post:", error);
    }
  };

  // ✅ Handle adding a comment to a post
  const handleComment = async (index) => {
    if (newComments[index]?.trim()) {
      const postId = posts[index]._id;
      try {
        const response = await axios.post(
          `${URL_API}/posts/${postId}/comments`,
          { comment: newComments[index] }
        );
        const updatedPosts = [...posts];
        updatedPosts[index] = response.data;
        setPosts(updatedPosts);
        setNewComments({ ...newComments, [index]: "" });
      } catch (error) {
        console.error("Error adding comment:", error);
      }
    }
  };

  // ✅ Handle global like (stored in MongoDB)
  const handleGlobalLike = async () => {
    try {
      const response = await axios.post(`${URL_API}/global-likes`);
      setGlobalLikes(response.data.likes); // Update state with new count from backend
    } catch (error) {
      console.error("Error updating global likes:", error);
    }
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

          {/* ✅ Global Like and Comment Count */}
          <div className="forum-stats">
            <div
              className="stat-item"
              onClick={handleGlobalLike}
              style={{ cursor: "pointer" }}
            >
              <span className="icon">❤</span> {globalLikes}
            </div>
            <div className="stat-item">
              <span className="icon">💬</span> {posts.length}
            </div>
          </div>

          {/* ✅ Posts Section */}
          <div className="forum-content">
            <div className="forum-posts">
              {posts.map((post, index) => (
                <div key={post._id} className="post">
                  <p>{post.text}</p>
                  <div className="post-stats">
                    <span
                      className="icon love-icon"
                      onClick={() => handleLike(index)}
                      style={{ cursor: "pointer" }}
                    >
                      ❤
                    </span>
                    <span className="like-count">{post.likes}</span>
                  </div>
                  <div className="comments-section">
                    <h4>Comments</h4>
                    {post.comments.length > 0 ? (
                      post.comments.map((comment, i) => (
                        <p key={i}>- {comment.text}</p>
                      ))
                    ) : (
                      <p>No comments yet</p>
                    )}
                    <input
                      type="text"
                      placeholder="Add a comment ..."
                      value={newComments[index] || ""}
                      onChange={(e) =>
                        setNewComments({
                          ...newComments,
                          [index]: e.target.value,
                        })
                      }
                    />
                    <button onClick={() => handleComment(index)}>Post</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ✅ Form for New Post */}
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
