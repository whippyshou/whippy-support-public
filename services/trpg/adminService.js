const CodeModel = require("../../dbmodels/trpg/codeModel");
const UserModel = require("../../dbmodels/trpg/userModel");
const Util = require("./utilService");
const moment = require('moment')

const adminService = {
    getCounter: function (req, res, next) {
        CounterModel.find({ date: Util.date() }, async function (err, result) {
            req.session.counter = result;
            next()
        });
    },

    //user

    getUserDataPage: async function (page, query, keyword ) {
        return await UserModel.getList(page, query, keyword)
    },
    deleteUserData: async function (id) {
        await UserModel.deleteOne({ id: id })
        return true;
    },
    updateUserData: async function (id) {
        await UserModel.updateUser(id)
        return true;
    },

    //code
    getCodeDataPage: async function (page,  keyword ) {
        return await CodeModel.getList(page, keyword)
    },
    postCodeData: async function (data) {

        const code = {
            email: data.email || "user@whippy.kr",
            username: "whippy-support",
            code: data.code || Util.getCode(),
            class: data.class || "MEMBERSHIP",
            admin : true
        }

        await CodeModel.create(code)
        return true;
    },
    deleteCodeData: async function (code) {
        await UserModel.deleteMany({ code: code })
        await CodeModel.deleteMany({ code:code })
        return true;
    },
    deleteMembershipData: async function (list) {

        // await UserModel.deleteMany({ code: code })
        // await CodeModel.deleteMany({ code:code })
       
        return true;
    },

    //board

    getBoardDataPage: async function (page, keyword ) {
        return await BoardModel.getList(page, keyword)
    },

    getBoardData: async function (id ) {
        return await BoardModel.findOne({_id:id})
    },
    deleteBoardData: async function (id) {
        await BoardModel.deleteOne({ _id: id })
        return true;
    },
 


    
    getDebugDataPage: async function (page, keyword ) {
        return await ErrorModel.getList(page, keyword)
    },
    deleteDebugData: async function (id) {
        await ErrorModel.deleteOne({ _id: id })
        return true;
    },
    deleteDebugDataAll: async function () {
        await ErrorModel.deleteMany({ })
        return true;
    },

    getCounterData: async function (date) {

        const dataList = await CounterModel.find({timestamp: date ,  $or: [ {url:{ $regex: "desc", $options: 'i' }},{url:{ $regex: "handout/v", $options: 'i' }},{url:{ $regex: "twit", $options: 'i' }},{url:{ $regex: "counter", $options: 'i' }}]  }).sort({url:1});

        const counter_index = dataList.map(function (d) { return d['url'] }).indexOf('counter');
        const counter_data = dataList[counter_index]
        dataList.splice(counter_index, 1)
    },

    getTwitData: async function (date) {

        let tomorrow = new Date(date)
        tomorrow.setDate(tomorrow.getDate() + 1);

        const statusCnt = await StatusModel.find({timestamp: {$gte:date, $lte: tomorrow}}).count();
        const statusAll = await StatusModel.count();

        const favoCnt = await FavoriteModel.find({timestamp: {$gte:date, $lte: tomorrow}}).count();
        const favoAll = await FavoriteModel.count();

        return {statusCnt: statusCnt, statusAll:statusAll, favoCnt: favoCnt, favoAll: favoAll}
    },

}



module.exports = adminService;