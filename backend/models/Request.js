import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    userName: String,
    service: String,
    description: String,
    location: String,
    status: {
      type: String,
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Request", requestSchema);