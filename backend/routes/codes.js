const express = require('express');
const router = express.Router();
const { Code } = require('../models');

router.get('/', async (req, res) => {
  try {
    const codes = await Code.findAll();
    res.json(codes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { language, Code: codeContent, IdComposant } = req.body;
    
    const code = await Code.create({
      language,
      Code: codeContent,
      IdComposant
    });
    
    res.status(201).json(code);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;