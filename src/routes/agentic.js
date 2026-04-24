const express = require('express');
const router = express.Router();
const { compatibilityAgent, benchmarkingAgent, valuationAgent } = require('../../models/crew');

router.get('/agentic', async (req, res) => {
  const cpu = req.query.cpu;
  const gpu = req.query.gpu;
  const ram = req.query.ram;
  const compatibility = await compatibilityAgent.run({ cpu, gpu, ram });
  const benchmark = await benchmarkingAgent.run({ cpu, gpu, ram });
  const valuation = await valuationAgent.run({ cpu, gpu, ram });
  res.json({ compatibility, benchmark, valuation });
});

module.exports = router;
