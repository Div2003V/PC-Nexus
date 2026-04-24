const express = require('express');
const router = express.Router();
const yolo = require('../../models/yolo');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.post('/identify', upload.single('image'), async (req, res) => {
  const image = req.file.path;
  const results = await yolo(image);
  res.json(results);
});

module.exports = router;
