import { Router } from "express";
import Pet from "../models/pet.model.js";

const router = Router();

router.get("/", async (req, res) => {
  const pets = await Pet.find();
  res.json(pets);
});

export default router;
