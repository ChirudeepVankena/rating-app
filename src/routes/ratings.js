const express = require("express");
const { Rating } = require("../models");
const auth = require("../middlewares/auth");
const router = express.Router();

router.post("/:storeId", auth, async (req, res) => {
  const { rating } = req.body;
  const { storeId } = req.params;
  const userId = req.user.id;

  const [r, created] = await Rating.findOrCreate({
    where: { userId, storeId },
    defaults: { rating },
  });

  if (!created) {
    r.rating = rating;
    await r.save();
  }

  res.json(r);
});

module.exports = router;
