const router = require('express').Router();

router.get('/', descController.startDesc);
router.get('/script', descController.startScript);
router.post('/script', descController.postScript);
router.get('/script/complete', descController.getScript);
router.get('/macro', descController.startMacro);
router.post('/macro', descController.postMacro);
router.get('/macro/complete', descController.getMacro);
router.get('/css', descController.getCss);

module.exports = router;