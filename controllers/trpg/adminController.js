const CounterModel = require("../../dbmodels/trpg/counterModel");
const UserModel = require("../../dbmodels/trpg/userModel");
const adminService = require("../../services/trpg/adminService");
const moment = require('moment')

const adminController = {

    adminStart: function (req, res, next) {
        res.render('admin/adminList', { user: req.user, msg: req.flash('msg') });
    },

    redirectUser: async function (req, res, next) {
        res.redirect("/oauth/admin/user/list/1")
    },

    getUserList: async function (req, res, next) {
        try {
            let query = {}
            if (req.query.class == 'free')
                query = { membership: false }
            else if (req.query.class == 'membership')
                query = { membership: true }

            const dataList = await adminService.getUserDataPage(req.params.page, query, req.query.keyword)
            const keyword_url = (req.query.keyword || req.query.class) ? "?keyword=" + req.query.keyword + "&class=" + req.query.class : ""

            res.render("admin/userList", { user: req.user, msg: req.flash('msg'), data: dataList, search_url: keyword_url, query: req.query })
        } catch (err) {
            req.flash('msg', err.toString())

            await ErrorModel.catchError(err, Util.ip(req));
            res.redirect('/oauth/admin')
        }
    },

    deleteUser: async function (req, res, next) {

        try {
            const delete_flag = await adminService.deleteUserData(req.body.id)
            res.send({ result: delete_flag })
        } catch (err) {
            req.flash('msg', err.toString())

            await ErrorModel.catchError(err, Util.ip(req));
            res.send({ result: false })
        }

    },

    updateUser: async function (req, res, next) {

        try {
            const update_flag = await adminService.updateUserData(req.body.id)
            res.send({ result: update_flag })
        } catch (err) {
            req.flash('msg', err.toString())

            await ErrorModel.catchError(err, Util.ip(req));
            res.send({ result: false })
        }
    },


    redirectCode: async function (req, res, next) {
        res.redirect("/oauth/admin/code/list/1")
    },

    getCodeList: async function (req, res, next) {
        try {

            const dataList = await adminService.getCodeDataPage(req.params.page, req.query.keyword)
            const keyword_url = (req.query.keyword || req.query.class) ? "?keyword=" + req.query.keyword : ""

            res.render("admin/codeList", { user: req.user, msg: req.flash('msg'), data: dataList, search_url: keyword_url, query: req.query })
        } catch (err) {
            req.flash('msg', err.toString())

            await ErrorModel.catchError(err, Util.ip(req));
            res.redirect('/oauth/admin')
        }
    },

    deleteCode: async function (req, res, next) {
        try {
            const delete_flag = await adminService.deleteCodeData(req.body.id)
            res.send({ result: delete_flag })
        } catch (err) {
            req.flash('msg', err.toString())

            await ErrorModel.catchError(err, Util.ip(req));
            res.send({ result: false })
        }
    },

    issueCode: async function (req, res, next) {
        res.render("admin/issueCode", { user: req.user, msg: req.flash('msg') })
    },

    postCode: async function (req, res, next) {
        try {
            await adminService.postCodeData(req.body)
            req.flash('msg', "코드 등록 완료.")

        } catch (err) {
            req.flash('msg', err.toString())
            await ErrorModel.catchError(err, Util.ip(req));

        } finally {
            res.redirect('/oauth/admin/code')
        }

    },

    manageMembership: async function (req, res, next) {
        res.render("admin/manageMembership", { user: req.user, msg: req.flash('msg') })
    },

    updateMembershipList: async function (req, res, next) {

        try {
            await adminService.deleteMembershipData(req.body.list)
            req.flash('msg', "멤버십 리스트 업데이트 완료.")

        } catch (err) {
            await ErrorModel.catchError(err, Util.ip(req));
            req.flash('msg', "오류 발생.")

        } finally {
            res.redirect('/oauth/admin/code')
        }
    },

    redirectBoard: async function (req, res, next) {
        res.redirect("/oauth/admin/board/list/1")
    },

    getBoardList: async function (req, res, next) {
        try {
            const dataList = await adminService.getBoardDataPage(req.params.page, req.query.keyword)
            const keyword_url = (req.query.keyword ) ? "?keyword=" + req.query.keyword : ""
            res.render("admin/boardList", { user: req.user, msg: req.flash('msg'), data: dataList, search_url: keyword_url, query: req.query })
        } catch (err) {
            req.flash('msg', err.toString())
            await ErrorModel.catchError(err, Util.ip(req));
            res.redirect('/oauth/admin')
        }
    },
    
    getBoardData: async function (req, res, next) {
        try {
            const data = await adminService.getBoardData(req.params.id)
            if(data)
            res.render("admin/board", { user: req.user, msg: req.flash('msg'), data: data})
            else
            res.redirect('/oauth/admin/board')
        } catch (err) {
            req.flash('msg', err.toString())
            await ErrorModel.catchError(err, Util.ip(req));
            res.redirect('/oauth/admin')
        }
    },

    deleteBoard: async function (req, res, next) {
           try {
            const delete_flag = await adminService.deleteBoardData(req.body.id)
            res.send({ result: delete_flag })
        } catch (err) {
            req.flash('msg', err.toString())
            await ErrorModel.catchError(err, Util.ip(req));
            res.send({ result: false })
        }
    },



    
    redirectDebug: async function (req, res, next) {
        res.redirect("/oauth/admin/debug/list/1")
    },

    getDebugList: async function (req, res, next) {
        try {
     
            const dataList = await adminService.getDebugDataPage(req.params.page,  req.query.keyword)
            const keyword_url = (req.query.keyword) ? "?keyword=" + req.query.keyword : ""
            res.render("admin/debugList", { user: req.user, msg: req.flash('msg'), data: dataList, search_url: keyword_url, query: req.query })
        } catch (err) {

            req.flash('msg', err.toString())
            await ErrorModel.catchError(err, Util.ip(req));
            res.redirect('/oauth/admin')
        }
    },

    deleteDebug: async function (req, res, next) {

        try {
            const delete_flag = await adminService.deleteDebugData(req.body.id)
            res.send({ result: delete_flag })
        } catch (err) {
            req.flash('msg', err.toString())

            await ErrorModel.catchError(err, Util.ip(req));
            res.send({ result: false })
        }

    },
    deleteDebugAll: async function (req, res, next) {

        try {
            const delete_flag = await adminService.deleteDebugDataAll()
            res.send({ result: delete_flag })
        } catch (err) {
            req.flash('msg', err.toString())

            await ErrorModel.catchError(err, Util.ip(req));
            res.send({ result: false })
        }

    },


        
    getCounterList: async function (req, res, next) {
        try {

            const query_date = req.query.date ?   new Date(new Date(req.query.date).toLocaleDateString('ko-Kr')):  new Date(new Date().toLocaleDateString('ko-Kr'))
            const dataList = await adminService.getCounterData(query_date);
            const twitList = await adminService.getTwitData(query_date);

            
            let yesterday = new Date(query_date)
            let tomorrow = new Date(query_date)
            yesterday.setDate(yesterday.getDate() -1);
            tomorrow.setDate(tomorrow.getDate() + 1);

            const date = {today :moment().format("YYYY-MM-DD"),
             yesterday:moment(yesterday).format("YYYY-MM-DD"), 
             tomorrow: moment(tomorrow).format("YYYY-MM-DD")} 

            res.render("admin/counterList", { user: req.user, msg: req.flash('msg'), data: dataList.data, counter:dataList.counter,  query: req.query , date:dataList.date, date_data:date  ,twitData: twitList})

        } catch (err) {
            req.flash('msg', err.toString())
            await ErrorModel.catchError(err, Util.ip(req));
            res.redirect('/oauth/admin')
        }
    },




}

module.exports = adminController;