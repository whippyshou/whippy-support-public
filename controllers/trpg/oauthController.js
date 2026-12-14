const oauthController = {

    startOauth: function (req, res, next) {
        res.render('oauth/profile', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },

    userLogin: async function (req, res, next) {
        const url = req.session.returnTo || "/";
        const checkLogin = await oauthService.isUserCheck(req);
        if (!checkLogin)
            req.logout();
        res.redirect(url);
    },


    register: function (req, res, next) {
            res.render('oauth/code', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },

    getIssue: async function (req, res, next) {
        await oauthService.isCodeCheck(req);
        res.redirect('/oauth');
    },

    reIssue: async function (req, res, next) {
        if(req.user.membership){
            const msg = await oauthService.getCodeAgain(req);
            res.send(JSON.stringify(msg))
        }
        else{
            res.send(JSON.stringify({ code: 401, msg: "멤버십 가입 후 재발급이 가능합니다." })) 
        }
    },

    recommand: function (req, res, next) {
        res.render('oauth/recommand', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },

    postRecommand: async function (req, res, next) {
        await oauthService.recommand(req);
        req.flash('msg', '문의를 등록했습니다.')
        res.redirect('/oauth');
    },

    getLogOut: function (req, res, next) {
        const url = req.headers.referer
        req.logout();
        req.flash('msg', '로그아웃 완료')
        res.redirect(url);
    },

    returnTo: function (req, res, next) {
        req.session.returnTo = req.headers.referer;
        next();
    }
}


module.exports = oauthController;