import Provider from "../models/Provider.js";
import { sortProviders } from "../utils/matchAlgorithm.js";

export const getProviders = async (req, res) => {
  try {
    const providers = await Provider.find();
    const sortedProviders = sortProviders(providers);
    res.json(sortedProviders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addProvider = async (req, res) => {
  try {
    const provider = new Provider(req.body);
    await provider.save();
    res.status(201).json(provider);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};