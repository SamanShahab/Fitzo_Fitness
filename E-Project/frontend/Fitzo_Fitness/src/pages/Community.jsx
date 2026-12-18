import { useEffect, useState } from "react";
import API from "../services/api";

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [commentText, setCommentText] = useState("");

  const fetchPosts = async () => {
    const { data } = await API.get("/posts");
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async () => {
    await API.post("/posts", { content });
    setContent("");
    fetchPosts();
  };

  const likePost = async (id) => {
    await API.post(`/posts/${id}/like`);
    fetchPosts();
  };

  const commentPost = async (id) => {
    await API.post(`/posts/${id}/comment`, { text: commentText });
    setCommentText("");
    fetchPosts();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>🧑‍🤝‍🧑 Community</h1>

      <div className="card">
        <textarea placeholder="Share your fitness journey..." value={content} onChange={(e) => setContent(e.target.value)} />
        <button onClick={createPost}>Post</button>
      </div>

      <div className="grid">
        {posts.map((p) => (
          <div key={p._id} className="card">
            <h4>{p.user?.name}</h4>
            <p>{p.content}</p>
            <p>❤️ {p.likes.length}</p>
            <button onClick={() => likePost(p._id)}>Like</button>

            <div style={{ marginTop: 10 }}>
              <input placeholder="Write a comment..." value={commentText} onChange={(e) => setCommentText(e.target.value)} />
              <button onClick={() => commentPost(p._id)}>Comment</button>
            </div>

            {p.comments.map((c, i) => (
              <p key={i}><strong>{c.user}</strong>: {c.text}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
