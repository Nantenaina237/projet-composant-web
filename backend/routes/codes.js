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

// AJOUTER CETTE ROUTE PUT
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { language, Code: codeContent, IdComposant } = req.body;
    
    console.log('📝 Mise à jour code ID:', id, { 
      language, 
      codeLength: codeContent?.length,
      IdComposant 
    });
    
    const code = await Code.findByPk(id);
    if (!code) {
      return res.status(404).json({ 
        success: false, 
        error: 'Code non trouvé' 
      });
    }
    
    // Mettre à jour le code
    await code.update({
      language: language || code.language,
      Code: codeContent || code.Code,
      IdComposant: IdComposant || code.IdComposant
    });
    
    console.log('✅ Code mis à jour pour le langage:', code.language);
    
    res.json({ 
      success: true, 
      message: 'Code mis à jour avec succès',
      data: code
    });
  } catch (error) {
    console.error('❌ Erreur mise à jour code:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Erreur lors de la mise à jour du code: ' + error.message 
    });
  }
});

module.exports = router;