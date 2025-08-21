import Post from "../models/Post.js";


export const createPost = async (req, res) => {
  const { text } = req.body;
  const newPost = new Post({ text });
  await newPost.save();
  res.status(201).json(newPost);
};

export const getPostById = async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json(post);
};

export const getPosts = async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
};

export const updatePost = async (req, res) => {
  const { text } = req.body;
  const post = await Post.findByIdAndUpdate(
    req.params.postId,
    { text },
    { new: true }
  );

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json(post);
};


export const deletePost = async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.postId);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json({ message: "Post deleted successfully" });
};
