const oauthController = require('../../controllers/trpg/oauthController');

module.exports = (passport) => {
    const router = require('express').Router();
    
    const admin = require('./admin')
    router.use('/admin', admin);

    router.get('/', oauthController.startOauth);

    router.get('/code', middleWare.isAuthenticated, oauthController.register)
    router.post('/code', middleWare.isAuthenticated, oauthController.getIssue)
    router.post('/code/reissue', middleWare.isAuthenticated, oauthController.reIssue)

    router.get('/recommand', middleWare.isAuthenticated, oauthController.recommand);
    router.post('/recommand', middleWare.isAuthenticated, oauthController.postRecommand)

    router.get('/login', passport.authenticate('google', { scope:[ 'email', 'profile'] }));
    router.get( '/callback', passport.authenticate( 'google', {failureRedirect: '/error'}), oauthController.userLogin);

    router.get('/logout', oauthController.getLogOut);

    return router;
}




