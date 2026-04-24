const express = require('express');
const router = express.Router();
const inventory = require('../../utils/inventory');

router.get('/ledger', async (req, res) => {
  const componentId = req.query.componentId;
  const result = await inventory(componentId);
  res.json(result);
});

module.exports = router;
