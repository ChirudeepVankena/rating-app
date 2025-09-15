const express = require("express");
const { Store, Rating } = require("../models");
const auth = require("../middlewares/auth");
const router = express.Router();

router.post("/", async (req, res) => {
  const { name, address } = req.body;
  const store = await Store.create({ name, address });
  res.json(store);
});

router.get("/", async (req, res) => {
  const stores = await Store.findAll();
  res.json(stores);
});

module.exports = router;
