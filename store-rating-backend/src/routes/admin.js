const router = require("express").Router();
const auth = require("../middleware/Auth");
const role = require("../middleware/role");
const { User, Store, Rating } = require("../models");

router.get("/dashboard", auth, role("ADMIN"), async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();
    
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/add-user", auth, role("ADMIN"), async (req, res) => {
  const { name, email, password, address, role } = req.body;
  try {
    const newUser = await User.create({ name, email, password, address, role });
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: "Failed to create user" });
  }
});

router.get("/stores", auth, role("ADMIN"), async (req, res) => {
  try {
    const stores = await Store.findAll({
      include: [{ model: Rating, attributes: ['rating'] }]
    });
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch stores" });
  }
});




module.exports = router;
