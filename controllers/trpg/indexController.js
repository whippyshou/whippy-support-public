const path = require("path");

const Index = {

    startIndex: function (req, res, next) {
        res.render('index/index', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },
    redirectIndex: function (req, res, next) {
        res.redirect('/');
    },
    getPolicy: function (req, res, next) {
        const HTML = req.body.type == 'privacy'? PRIVACY_HTML : TERMS_HTML
        res.sendFile(path.join(__dirname, '..', '..', 'config','trpg', HTML));
    },
    testIndex: function (req, res, next) {
        res.render('index/testerLogin', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },
    isTester: function (req, res, next) {

        if (req.body.password == TESTER_PWD) {
            res.cookie('tester', true, { maxAge: 86400000, httpOnly: true })
            req.flash('msg', '확인되었습니다.')
            res.redirect('/');
        }
        else {
            req.flash('msg', '비밀번호를 다시 한번 확인해주세요.')
            res.redirect('/test')
        }
    }

}

module.exports = Index;