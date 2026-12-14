const router = require('express').Router();

router.get('/', indexController.startIndex)
router.get('/index', indexController.redirectIndex)
router.put('/policy', indexController.getPolicy)

module.exports = router;