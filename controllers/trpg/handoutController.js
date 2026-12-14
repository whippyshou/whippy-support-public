const HandoutModel = require("../../dbmodels/trpg/handoutModel");
const handOutService = require("../../services/trpg/handoutService");

const handOutController = {
    startHandOut:function(req,res,next){
        res.render('handout/handoutIndex', { user: req.user,  msg: req.flash('msg') ,notice:req.notice});
    },

    getHandOutList: async function (req, res, next) {
        try {
            const login_flag = await handOutService.isHandOutPermission(req.params.id, req.user, req.session[req.params.id]);
            if (login_flag){
                req.session[req.params.id]=true;
                res.render('handout/handoutList', { user: req.user, msg: req.flash('msg'), id: req.params.id, notice: req.notice });
            }
            else
                res.redirect('/handout/login/' + req.params.id)
        } catch (err) {
            if (err.toString().indexOf('정비') != -1)
                req.flash('msg', "정비중입니다.");
            else{
                req.flash('msg', "오류가 발생했습니다. 다시 한번 시도해주세요.");
                await ErrorModel.catchError(err, Util.ip(req));
            }
            res.redirect('/')
        }
    },

    isLoginHandOut: async function (req, res, next) {
        try {
            const handoutData = await handOutService.isHandOutLogin(req.params.id, req.user, req.session[req.params.id])
            if (handoutData)
                res.redirect("/handout/" + req.params.id)
            else
                res.render('handout/handoutLogin', { user: req.user, msg: req.flash('msg'), id: req.params.id, notice: req.notice });
        } catch (err) {
            await ErrorModel.catchError(err, Util.ip(req));
            req.flash('msg', '잘못된 경로입니다. 다시 한번 시도해주세요.');
            res.redirect('/')
        }
    },

    isCheckPwd: async function (req, res, next) {
        try {
            const checkLogin = await handOutService.checkHandOutPwd(req.params.id, req.user, req.session[req.params.id], req.body.pwd);
            if (checkLogin){
                req.session[req.params.id] = true;
                res.redirect('/handout/' + req.params.id);
            }
            else
                res.redirect('/handout/login/' + req.params.id)

        } catch (err) {
            if (err.toString().indexOf('정비') != -1)
                req.flash('msg', "정비중입니다.");
            else {
                req.flash('msg', "오류가 발생했습니다. 다시 한번 시도해주세요.");
                await ErrorModel.catchError(err, Util.ip(req));
            }
            res.redirect('/')
        }
    },

    getForm: function (req, res, next) {
        if (req.session[req.query.id]) {
            let form = Template[req.query.id][req.query.num];
            res.send(JSON.stringify({code:200, msg: "success",form: form}))
        }
        else {
            res.send(JSON.stringify({code:401, msg: "error",form: null}))
        }
    },

    postCompleteHandOut: function (req, res, next) {
        req.session.handout = handOutService.makeHandOut(req.body.id, req.user, req.body)
        req.flash('msg',' 핸드아웃이 완성되었습니다.')
        res.redirect('/handout/complete')
    },

    getCompleteHandOut: function (req,res,next){
        if(req.session.handout){
            res.render('handout/handoutComplete', {  user: req.user, template_title: req.session.handout.title, template:   req.session.handout.list , msg: req.flash('msg'),notice:req.notice});
        }
        else
        res.redirect('/handout')
    }

}


module.exports = handOutController;