import Post from "../models/Post.js";


export const createPost = async (req, res) => {
  const { text } = req.body;

  const newPost = new Post({
    text,
    user: req.user.id, 
  });

  await newPost.save();
  res.json(newPost);
};


export const getPostById = async (req, res) => {
  const post = await Post.findById(req.params.postId).populate("user", "name email");
  if (!post) {
    return res.json({ message: "Post not found" });
  }
  res.json(post);
};

export const getPosts = async (req, res) => {
  const posts = await Post.find().populate("user", "name email").sort({ createdAt: -1 });
  res.json(posts);
};


export const updatePost = async (req, res) => {
  const { text } = req.body;
  const post = await Post.findById(req.params.postId);

  if (!post) {
    return res.json({ message: "Post not found" });
  }


  if (post.user.toString() !== req.user.id) {
    return res.json({ message: "Not allowed" });
  }

  post.text = text;
  await post.save();
  res.json(post);
};


export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.postId);

  if (!post) {
    return res.json({ message: "Post not " })
  }

  if (post.user.toString() !== req.user.id) {
    return res.json({ message: "Not allowed" })
  }

  await post.deleteOne();
  res.json({ message: "Post deleted" })
};
