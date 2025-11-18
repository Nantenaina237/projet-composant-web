const express = require('express');
const router = express.Router();
const { Composant, Code, Autre, CodeAutre } = require('../models');

router.get('/', async (req, res) => {
  try {
    const composants = await Composant.findAll({
      include: [
        { model: Code, as: 'codes' },
        { 
          model: Autre, 
          as: 'autres',
          include: [{ model: CodeAutre, as: 'codes' }]
        }
      ]
    });
    res.json(composants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const composant = await Composant.findByPk(req.params.id, {
      include: [
        { model: Code, as: 'codes' },
        { 
          model: Autre, 
          as: 'autres',
          include: [{ model: CodeAutre, as: 'codes' }]
        }
      ]
    });
    
    if (!composant) {
      return res.status(404).json({ error: 'Composant non trouvé' });
    }
    
    res.json(composant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { Category, Titre, Nom, Description, codes } = req.body;
    
    const composant = await Composant.create({
      Category,
      Titre,
      Nom,
      Description
    });
    
    if (codes && codes.length > 0) {
      await Promise.all(codes.map(code => 
        Code.create({
          ...code,
          IdComposant: composant.IdComposant
        })
      ));
    }
    
    const composantAvecCodes = await Composant.findByPk(composant.IdComposant, {
      include: [{ model: Code, as: 'codes' }]
    });
    
    res.status(201).json(composantAvecCodes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { Category, Titre, Nom, Description } = req.body;
    
    const composant = await Composant.findByPk(req.params.id);
    if (!composant) {
      return res.status(404).json({ error: 'Composant non trouvé' });
    }
    
    await composant.update({ Category, Titre, Nom, Description });
    res.json(composant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const composant = await Composant.findByPk(req.params.id);
    if (!composant) {
      return res.status(404).json({ error: 'Composant non trouvé' });
    }
    
    await composant.destroy();
    res.json({ message: 'Composant supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;