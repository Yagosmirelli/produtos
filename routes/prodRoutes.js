const express = require('express');
const router = express.Router();
const prodController = require('../controllers/prodController');

router.get('/', prodController.getProd);
router.post('/', prodController.createProd);
router.put('/:id', prodController.updateProd);
router.delete('/:id', prodController.deleteProd);

module.exports = router;