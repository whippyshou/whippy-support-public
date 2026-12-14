const adminController = require('../../controllers/trpg/adminController');

    const router = require('express').Router();
    router.use(middleWare.isAdmin);

    router.get('/', adminController.adminStart)

    router.get('/user/list/:page', adminController.getUserList)
    router.get('/user', adminController.redirectUser);
    router.put('/user', adminController.updateUser);
    router.delete('/user', adminController.deleteUser);

    router.get('/code/list/:page', adminController.getCodeList)
    router.get('/code', adminController.redirectCode);
    router.get('/code/issue', adminController.issueCode);
    router.post('/code/issue', adminController.postCode);
    router.get('/code/manage', adminController.manageMembership);
    router.post('/code/manage', adminController.updateMembershipList);
    router.delete('/code', adminController.deleteCode);

    router.get('/board/:id', adminController.getBoardData);
    router.get('/board/list/:page', adminController.getBoardList)
    router.get('/board', adminController.redirectBoard);
    router.delete('/board', adminController.deleteBoard);


    
    router.get('/debug/list/:page', adminController.getDebugList)
    router.get('/debug', adminController.redirectDebug);
    router.delete('/debug', adminController.deleteDebug);
    router.delete('/debug/all', adminController.deleteDebugAll);


    router.get('/counter', adminController.getCounterList)



    // router.get('/counter', adminService.getCounter, (req,res)=>{
    //     res.render('admin/adminCounter',{user:req.user, msg: req.flash('msg'), notice:req.notice, counter:req.session.counter});
    // })

    module.exports = router;

