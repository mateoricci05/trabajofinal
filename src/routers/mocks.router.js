import { Router } from "express";
import { generateMockUsers } from "../mocks/users.mock.js";
import { generateMockPets } from "../mocks/pets.mock.js";
import User from "../models/user.model.js";
import Pet from "../models/pet.model.js";

const router = Router();

router.get("/mockingpets", (req, res) => {
  const pets = generateMockPets(20);
  res.json({ status: "success", payload: pets });
});

router.get("/mockingusers", async (req, res, next) => {
  try {
    const quantity = parseInt(req.query.quantity) || 50;
    if (quantity <= 0 || quantity > 1000) {
      return res.status(400).json({
        status: "error",
        message: "Quantity debe ser entre 1 y 1000"
      });
    }

    const users = await generateMockUsers(quantity);

    res.json({
      status: "success",
      generatedAt: new Date(),
      total: users.length,
      payload: users
    });

  } catch (error) {
    next(error);
  }
});

router.post("/generateData", async (req, res, next) => {
  try {
    let { users, pets } = req.body;

    users = parseInt(users);
    pets = parseInt(pets);

    if (isNaN(users) || isNaN(pets) || users <= 0 || pets <= 0) {
      return res.status(400).json({
        status: "error",
        message: "users y pets deben ser números positivos"
      });
    }

    const mockUsers = await generateMockUsers(users);
    const mockPets = generateMockPets(pets);

    const insertedPets = await Pet.insertMany(mockPets);

    mockUsers.forEach(user => {
      const randomPets = insertedPets
        .sort(() => 0.5 - Math.random())
        .slice(0, Math.floor(Math.random() * 3));

      user.pets = randomPets.map(p => p._id);
    });

    const insertedUsers = await User.insertMany(mockUsers);

    res.json({
      status: "success",
      generatedAt: new Date(),
      inserted: {
        users: insertedUsers.length,
        pets: insertedPets.length
      }
    });

  } catch (error) {
    next(error);
  }
});

router.post("/seed", async (req, res, next) => {
  try {
    await User.deleteMany();
    await Pet.deleteMany();

    const mockUsers = await generateMockUsers(100);
    const mockPets = generateMockPets(100);

    const insertedPets = await Pet.insertMany(mockPets);
    await User.insertMany(mockUsers);

    res.json({
      status: "success",
      message: "Base de datos reiniciada con 100 users y 100 pets"
    });

  } catch (error) {
    next(error);
  }
});

export default router;
