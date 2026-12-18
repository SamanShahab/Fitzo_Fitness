import { useState } from "react";
import API from "../services/api";

export default function PostCard({ post, refreshPosts }) {
  const [comment, setComment] = useState("");

  const likePost = async () => {
    await API.post(`/posts/${post._id}/like`);
    refreshPosts();
  };

  const addComment = async () => {
    if (!comment) return;
    await API.post(`/posts/${post._id}/comment`, { text: comment });
    setComment("");
    refreshPosts();
  };

  return (
    <div style={{
      background: "rgba(255,255,255,0.08)",
      padding: 20,
      borderRadius: 16,
      boxShadow: "0 0 15px rgba(0,0,0,0.2)",
      marginBottom: 20
    }}>
      <h4>{post.user.name}</h4>
      <p>{post.content}</p>
      <button onClick={likePost}>👍 {post.likes.length}</button>

      <div style={{ marginTop: 10 }}>
        <input 
          placeholder="Add a comment" 
          value={comment} 
          onChange={(e) => setComment(e.target.value)} 
        />
        <button onClick={addComment}>Comment</button>
      </div>

      {post.comments.length > 0 && (
        <div style={{ marginTop: 10 }}>
          <h5>Comments:</h5>
          {post.comments.map((c) => (
            <p key={c._id}><strong>{c.user.name}:</strong> {c.text}</p>
          ))}
        </div>
      )}
    </div>
  );
}
