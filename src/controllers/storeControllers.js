// controllers/storeControllers.js
const Store = require('../models/storeModel');
const Rating = require('../models/ratingModel');

exports.createStore = async (req, res) => {
  try {
    const { name, location, owner_id } = req.body;

    if (!name || !location || !owner_id) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const store = await Store.create({ name, location, owner_id });
    res.status(201).json({ message: "Store created successfully", store });
  } catch (err) {
    console.error("Create store error:", err);
    res.status(500).json({ message: "Error creating store" });
  }
};

exports.listStores = async (req, res) => {
  try {
    const stores = await Store.findAll();
    res.json(stores);
  } catch (err) {
    console.error("List stores error:", err);
    res.status(500).json({ message: "Error fetching stores" });
  }
};

exports.getStoreDetails = async (req, res) => {
  try {
    const id = req.params.id;
    const store = await Store.findById(id);
    if (!store) return res.status(404).json({ message: "Store not found" });

    // also return avg rating for the store
    const avgRating = await Rating.getAverageForStore(id);
    store.avgRating = avgRating;

    res.json(store);
  } catch (err) {
    console.error("Get store details error:", err);
    res.status(500).json({ message: "Error fetching store details" });
  }
};
