import express from "express";
import { getProviders, addProvider } from "../controllers/providerController.js";

const router = express.Router();

router.get("/", getProviders);
router.post("/", addProvider);

export default router;