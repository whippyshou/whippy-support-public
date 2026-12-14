const twitController = require('../../controllers/trpg/twitController');

const router = require('express').Router();
router.get('/', twitController.startTwit)

module.exports = router;

