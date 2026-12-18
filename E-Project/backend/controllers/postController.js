import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  const post = await Post.create({ content: req.body.content, user: req.user.id });
  res.json(post);
};

export const getPosts = async (req, res) => {
  const posts = await Post.find().populate("user", "name profilePic");
  res.json(posts);
};

export const likePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.likes.push(req.user.id);
  await post.save();
  res.json(post);
};

export const commentPost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.comments.push({ user: req.user.id, text: req.body.text });
  await post.save();
  res.json(post);
};
