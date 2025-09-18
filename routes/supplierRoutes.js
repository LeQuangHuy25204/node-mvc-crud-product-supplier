const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

router.get('/', supplierController.getAll);
router.get('/new', supplierController.showNewForm);
router.post('/', supplierController.create);
router.get('/edit/:id', supplierController.showEditForm);
router.put('/:id', supplierController.update);
router.delete('/:id', supplierController.delete);

module.exports = router;
