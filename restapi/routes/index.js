const { Router } = require('express');
const controllers = require('../controllers');
const router = Router();

router.get('/', (req, res) => res.send('Welcome to SpaceX'));

router.post('/rockets', controllers.createRocket);
router.get('/rockets', controllers.getAllRockets);
router.get('/rockets/:id', controllers.getRocketById);
router.put('/rockets/:id', controllers.updateRocket);
router.delete('/rockets/:id', controllers.deleteRocket);

module.exports = router;