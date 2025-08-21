import { Router } from "express";

import {createPost, getPosts, getPostById, deletePost} from "../controllers/postController.js";

const router = Router();

router.post("/",  createPost);
router.get("/", getPosts);
router.get("/:postId", getPostById);
router.delete("/:postId",  deletePost);



export default router;
