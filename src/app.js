import express from "express";
import mongoose from "mongoose";
import mocksRouter from "./routers/mocks.router.js";
import usersRouter from "./routers/users.router.js";
import petsRouter from "./routers/pets.router.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/mocksDB")
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.error(err));

app.use("/api/mocks", mocksRouter);
app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);

app.use(errorHandler);

app.listen(8080, () => {
  console.log("Servidor PRO corriendo en puerto 8080");
});
