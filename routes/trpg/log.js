const logController = require('../../controllers/trpg/logController');
const router = require('express').Router();
const multer  = require('multer');
const middleWare = require('../../middlewares/trpg/middleWare');
const upload = multer({
    limits: { fieldSize: 50 * 1024 * 1024 }
  })

router.get('/', logController.startLog);
router.get('/epub', logController.startEpub);
router.post('/epub', middleWare.isMember, upload.single('cover'), logController.postEpub);
router.post('/epub/preview/', logController.previewEpub)
router.get('/epub/complete',middleWare.isMember,  logController.getEpub);
router.get('/epub/download',middleWare.isMember, logController.downloadEpub)

// router.get('/page',  logController.startPage);
// router.post('/page',  logController.postPage);
// router.post('/page/preview/', logController.previewPage)
// router.get('/page/complete', logController.getPage);

module.exports = router;