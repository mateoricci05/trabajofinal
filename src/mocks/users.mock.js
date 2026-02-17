import { faker } from "@faker-js/faker";
import { createHash } from "../utils/hash.js";

export const generateMockUsers = async (quantity) => {
  const users = [];

  for (let i = 0; i < quantity; i++) {
    const hashedPassword = await createHash("coder123");

    users.push({
      first_name: faker.person.firstName(),
      last_name: faker.person.lastName(),
      email: faker.internet.email(),
      password: hashedPassword,
      role: Math.random() > 0.5 ? "admin" : "user",
      pets: []
    });
  }

  return users;
};
