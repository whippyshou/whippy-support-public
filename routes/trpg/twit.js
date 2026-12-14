const twitController = require('../../controllers/trpg/twitController');

const router = require('express').Router();

const box = require('./box')
router.use('/box', box);
router.use(middleWare.refreshMacroData)

router.get('/', twitController.startTwit)

// router.get('/status', twitController.getReadyTwit('status'))
// router.get('/favorite', twitController.getReadyTwit('favorite'))

// router.get('/location', twitController.locationRender);
// router.post('/location', twitController.locationRenderChange);

// router.post('/status/delete',  twitController.postProcessReady('status'))
// router.post('/favorite/delete',  twitController.postProcessReady('favorite'))

// router.get('/status/delete',  twitController.getProcessReady('status'))
// router.get('/favorite/delete',  twitController.getProcessReady('favorite'))

// router.get('/status/delete/getdatalist', twitController.getProcessData('status'))
// router.get('/favorite/delete/getdatalist', twitController.getProcessData('favorite'))

// router.post('/status/delete/getdatalist', twitController.postProcessDataStart('status'))
// router.post('/favorite/delete/getdatalist', twitController.postProcessDataStart('favorite'))

// router.get('/status/delete/process', twitController.getProcessDelete('status'))
// router.get('/favorite/delete/process', twitController.getProcessDelete('favorite'))

// router.post('/status/delete/process', twitController.postProcessStart('status'));
// router.post('/favorite/delete/process',  twitController.postProcessStart('favorite'));

module.exports = router;

