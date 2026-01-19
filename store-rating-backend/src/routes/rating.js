const router = require("express").Router();
const auth = require("../middleware/Auth");
const { Rating, Store } = require("../models");

// Submit or update rating
router.post("/", auth, async (req, res) => {
  try {
    const { store_id, rating } = req.body;
    if (!store_id || !rating) return res.status(400).json({ message: "Store ID and rating required" });

    const user_id = req.user.id;

    let existing = await Rating.findOne({ where: { user_id, store_id } });
    if (existing) {
      existing.rating = rating;
      await existing.save();
      return res.json({ message: "Rating updated", rating: existing });
    }

    const newRating = await Rating.create({ user_id, store_id, rating });
    res.status(201).json({ message: "Rating submitted", rating: newRating });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Rating failed", error: error.message });
  }
});

// Get ratings for a store
router.get("/store/:id", auth, async (req, res) => {
  try {
    const store_id = req.params.id;
    const store = await Store.findByPk(store_id);
    if (!store) return res.status(404).json({ message: "Store not found" });

    const ratings = await Rating.findAll({ where: { store_id } });
    const averageRating = ratings.length
      ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
      : 0;

    res.json({ store: store.name, ratings, averageRating });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch ratings", error: error.message });
  }
});

module.exports = router;
