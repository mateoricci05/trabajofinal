import mongoose from "mongoose";

const petSchema = new mongoose.Schema({
  name: String,
  specie: String,
  birthDate: Date,
  adopted: Boolean
}, { timestamps: true });

export default mongoose.model("Pet", petSchema);
