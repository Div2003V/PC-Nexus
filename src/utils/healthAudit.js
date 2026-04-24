const yolo = require('./yolo');

async function healthAudit(image) {
  const results = await yolo(image);
  let healthScore = 100;
  for (const box of results.boxes) {
    const label = box.label;
    if (label === 'bulging_capacitor' || label === 'io_rust' || label === 'pcb_burn') {
      healthScore -= 20;
    }
  }
  return {
    health_score: Math.max(healthScore, 0),
    issues: results.boxes.map(box => box.label)
  };
}

module.exports = healthAudit;
