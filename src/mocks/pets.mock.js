import { faker } from "@faker-js/faker";

export const generateMockPets = (quantity) => {
  const pets = [];

  for (let i = 0; i < quantity; i++) {
    pets.push({
      name: faker.animal.dog(),
      specie: "dog",
      birthDate: faker.date.past(),
      adopted: false
    });
  }

  return pets;
};
