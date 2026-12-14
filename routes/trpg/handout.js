const router = require('express').Router();


router.get('/', handOutController.startHandOut)
router.get('/complete', handOutController.getCompleteHandOut)
router.post('/complete', handOutController.postCompleteHandOut)
router.get('/:id', handOutController.getHandOutList)
router.get('/login/:id', handOutController.isLoginHandOut)
router.post('/login/:id',handOutController.isCheckPwd);
router.get('/preview/:id', handOutController.getForm)

module.exports = router;