const { YOLOv8 } = require('yolov8');

const model = new YOLOv8('yolov8s-pc-nexus.pt');

async function detect(image) {
  const results = await model.detect(image);
  return results;
}

module.exports = detect;
