import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";



dotenv.config();
connectDB();

const app = express();
app.use(express.json());


  const midil = (req, _res, next) => {

  console.log(` ${req.method} ${req.originalUrl}`);
  next();
};
app.use(midil)



app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);

});
