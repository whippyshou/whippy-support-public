const descController = {
    startDesc: function (req, res, next) {
        res.render('desc/descIndex', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },
    startScript: function (req, res, next) {
        res.render('desc/scriptSplit', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },
    postScript: function (req, res, next) {
        req.session.script = descService.script(req.body, req.user);
        res.redirect('/desc/script/complete')
    },
    getScript: function (req, res, next) {

        if (!req.user || !req.user.membership) {
            req.flash('msg', '멤버십 가입자에게 제공되는 기능입니다.')
            res.redirect('/desc/macro')
        }
        else {


            let script_data = req.session.script;
            req.session.script;
            if (script_data)
                res.render('desc/scriptComplete', { user: req.user, script: script_data, msg: req.flash('msg'), notice: req.notice });
            else
                res.redirect('/desc/script')
        }
    },
    startMacro: function (req, res, next) {
        res.render('desc/macroSplit', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },
    postMacro: async function (req, res, next) {
        try {
            if (!req.user || !req.user.membership) {
                req.flash('msg', '멤버십 가입자에게 제공되는 기능입니다.')
                res.redirect('/desc/macro')
            }
            else {
                req.session.macro = await descService.macro(req.body, req.user);
                res.redirect('/desc/macro/complete')
            }
        } catch (err) {
            delete req.session.macro;
            if (String(err).indexOf('limit') != -1)
                req.flash('msg', '구글 크롤링 리밋입니다. 차후에 다시 시도해주세요.')
            else
                req.flash('msg', '오류가 발생했습니다. 입력한 URL을 확인해주세요.')
            await ErrorModel.catchError(err, Util.ip(req));
            res.redirect('/desc/macro')
        }
    },
    getMacro: function (req, res, next) {
        let macro_data = req.session.macro;
        if (macro_data)
            res.render('desc/macroComplete', { user: req.user, macro: macro_data, msg: req.flash('msg'), notice: req.notice });
        else
            res.redirect('/desc/macro')
    },
    getCss: function (req, res, next) {
        res.render('desc/getDeco', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },
}

module.exports = descController;