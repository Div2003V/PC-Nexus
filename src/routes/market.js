const express = require('express');
const router = express.Router();
const valuation = require('../../utils/valuation');

router.get('/market', async (req, res) => {
  const cpu = req.query.cpu;
  const gpu = req.query.gpu;
  const ram = req.query.ram;
  const result = await valuation(cpu, gpu, ram);
  res.json(result);
});

module.exports = router;
