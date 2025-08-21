import { Router } from "express";
import { createPost, getPosts, getPostById, updatePost, deletePost } from "../controllers/postController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", protect, createPost);   
router.get("/", getPosts);              
router.get("/:postId", getPostById);   
router.put("/:postId", protect, updatePost); 
router.delete("/:postId", protect, deletePost)

export default router;
