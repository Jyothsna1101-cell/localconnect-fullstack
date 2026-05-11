import mongoose from "mongoose";

const providerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  service: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    default: 0
  },
  location: {
    type: String,
    required: true
  },
  availability: {
    type: String,
    enum: ["Online", "Busy", "Offline"],
    default: "Offline"
  }
}, { timestamps: true });

export default mongoose.model("Provider", providerSchema);