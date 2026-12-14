const { Progress } = require('express-progressbar');
const twitService = require('../../services/trpg/twitService');

const twitController = {

    startTwit: function (req, res, next) {
        res.render('twit/twitIndex', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },

    locationRender:function(req,res,next){
        res.render('twit/locationChange', { user: req.user, msg: req.flash('msg'), notice:req.notice});
    },

    locationRenderChange: async function (req, res, next) {
        try {
            const location_data = await twitService.changeLocation(req.user, req.body.location);
            req.flash('msg', "위치 변경 완료");
            req.user.profile._json.location = location_data;
        } catch (err) {
            if (err.toString().indexOf('401')!=-1)
                req.flash('msg', "멤버십 가입 후 이용 가능합니다.");
            else
                req.flash('msg', "오류가 발생했습니다. 다시 한번 시도해주세요.");
            await ErrorModel.catchError(err, Util.ip(req));
        } finally {
            res.redirect('/twit/location');
        }
    },

    getReadyTwit: function (type) {
        return async function (req, res, next) {
            try {
                const record = await twitService.getTwitRecord(req.user, type);
                res.render('twit/' + type + 'Delete', { user: req.user, msg: req.flash('msg'), recent_data: record[0], notice: req.notice });
            } catch (err) {
                await ErrorModel.catchError(err, Util.ip(req));
                req.flash('msg', "오류가 발생했습니다. 다시 한번 시도해주세요.");
                res.redirect('/twit')
            }
        }
    },

    postProcessReady(type){
        return async function (req, res, next) {
            try {
                const option_data = await twitService.getTwitOption(req.user, type, req.body)

                req.session[type] = {
                    option: req.body,
                    mode : req.body.mode_night,
                    option_data : option_data,
                    getData:true,
                    process : true
                }

                res.redirect('/twit/'+type+'/delete');

            } catch (err) {
                await ErrorModel.catchError(err, Util.ip(req));
                if (String(err).indexOf('limit')!=-1)
                    req.flash('msg', '트위터 리밋입니다. 잠시 후에 시도해주세요.')
                else
                    req.flash('msg', '오류가 발생했습니다. 다시 한번 시도해주세요.')
                delete req.session[type];
                res.redirect('/twit/' + type);
            }
        }
    },

    getProcessReady(type){
        return async function (req, res, next) {
            if (req.session[type]) {
                res.render('twit/twitProgress', {
                    user: req.user, msg: req.flash('msg'), deleteData: { type: type, mode: req.session[type].mode } ,notice:req.notice
                });
            }
            else
                res.redirect('/twit/'+type)
        }
    },

    getProcessData: function (type) {
        return async function (req, res, next) {
            if (req.session[type] && req.session[type].getData) {
                const p = new Progress(res);
                req.session[type].data_list = await twitService.getTwitListProgress(req.user,type,p);
                p.close();
                res.end();
            }
            else {
                res.redirect('/twit/'+type)
            }
        };
    },

    postProcessDataStart: function (type) {
        return async function (req, res, next) {
            req.session[type].getData = false;
            res.end();

        };
    },

    postProcessStart: function (type) {
        return async function (req, res, next) {
            req.session[type].process = false;
            res.end();
        };
    },

    getProcessDelete: function (type) {
        return async function (req, res, next) {
            if (req.session[type] && req.session[type].process) {

                
                const p = new Progress(res);
                const {data_list, option, mode, option_data} = req.session[type];
                delete req.session[type]
                
                let cnt = {allcnt: data_list.length,  passcnt : 0 , delcnt : 0, errcnt: 0}

                for (let i = 0; i < data_list.length; i++) {

                    const deleteData = mode ? await twitService.PostDeleteNight(data_list[i], i, req.user, option, option_data,type) : await twitService.PostDelete (data_list[i], i, req.user, option, option_data,type)
                    
                    deleteData.flag == 1 ? cnt.delcnt ++ : deleteData.flag ==-1 ? cnt.passcnt++ : cnt.errcnt ++

                    p.update(i, {
                        index: i,
                        cnt: cnt,
                        twitData: deleteData.data,
                        twit_flag: deleteData.flag_text
                    });
                }

                const data = await twitService.PostDeleteEnd(req.user,  cnt,  option, type);

                if (data)
                    req.user.profile._json = data;
                p.close();
                res.end();
            }
            else {
                res.redirect('/twit/'+type)
            }
        };
    }
}

module.exports = twitController;