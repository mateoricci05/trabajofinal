import { Router } from "express";
import User from "../models/user.model.js";

const router = Router();

router.get("/", async (req, res) => {
  const users = await User.find().populate("pets");
  res.json(users);
});

export default router;
