const CounterModel = require("../../dbmodels/trpg/counterModel");
const VisitorModel = require("../../dbmodels/trpg/visitorModel");
const NoticeModel = require("../../dbmodels/trpg/noticeModel")

const middleWare = {
    isAuthenticated: function (req, res, next) {
        if (req.isAuthenticated())
            return next();
        req.flash('msg', '로그인 후 이용해주세요.')
        res.redirect('/');
    },

    isAdmin: function (req, res, next) {
        if (req.isAuthenticated() && req.user.class == ADMIN)
            return next();
        req.flash('msg', '관리자 접근')
        res.redirect('/');
    },

    isMember: function (req, res, next) {
        if (req.isAuthenticated() && req.user.membership )
            return next();
        req.flash('msg', '멤버십 가입자에게만 제공되는 기능입니다.')
        res.redirect('/');
    },

    countVisitor: async function (req, res, next) {
        let tomorrow = new Date((new Date()).toLocaleDateString('ko-Kr'))
        tomorrow.setDate(tomorrow.getDate() + 1);
        const getUrl = String(req.url.match(/\/\w+\/\w+/i))
        if (req.cookies['connect.sid'] && (!req.cookies.counter)) {
            res.cookie('counter', true, { expires: tomorrow, httpOnly: true })
            await CounterModel.visitorCount("counter");
            await VisitorModel.visitorUrl(req.url, Util.ip(req))
        }
        else if (req.cookies['connect.sid'] && getUrl != 'null' && !req.cookies[getUrl]) {
            res.cookie(getUrl, true, { expires: tomorrow, httpOnly: true })
            await CounterModel.visitorCount(getUrl);
            await VisitorModel.visitorUrl(req.url, Util.ip(req))
        }
        return next();
    },

    refreshMacroData: function (req, res, next) {
        delete req.session.script;
        delete req.session.macro
        delete req.session.handout
        next();

    },


    getNotice: async function (req, res, next) {
        let url = req.url.match(/[^\/]+/);
        NoticeModel.find({ type: url }, {
            id: 1,
            active: 1,
            text: 1,
        }).then(async (result) => {
            if (result.length > 0) {
                req.notice = { data: result, getNotice: Util.getNotice };
            }
            return next();
        })
    },

    goToSecure: function (req, res, next) {

        let protocol = req.headers['x-forwarded-proto'] || req.protocol;
        if (protocol == 'https')
            next();
        else 
         return res.redirect("https://" + req.headers.host + req.url);
    
    },

    testMiddleWare: function (req, res, next) {
        if(req.user)
        console.log(req.user.profile.username)
        else
        console.log("no-login")
        console.log(req.headers)
        console.log(req.session)
        return next()
    }
}


module.exports = middleWare;