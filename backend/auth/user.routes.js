const express = require('express');
const auth = require('./auth.middleware');
const userController = require('./user.controller');

const router = express.Router();

router.get('/', auth, userController.getAll);
router.get('/:id', auth, userController.getById);
router.put('/:id', auth, userController.update);
router.delete('/:id', auth, userController.delete);

module.exports = router;
