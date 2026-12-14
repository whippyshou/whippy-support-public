const logService = require("../../services/trpg/logService");
var stream = require('stream');

//여기 멤버십 그거.. 

const logController = {
    startLog: function (req, res, next) {
        res.render('log/logIndex', { user: req.user, msg: req.flash('msg'), notice: req.notice  });
    },
    startEpub: function (req, res, next) {
        res.render('log/getEpubLog', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },
    postEpub: async function (req, res, next) {
        try{
            req.session.epubData = await logService.getEpubData(req.body, req.file, req.user.profile);
            res.redirect('/log/epub/complete')
        }catch(err){
            delete req.session.epubData
            await ErrorModel.catchError(err, Util.ip(req));
            req.flash('msg',"오류가 발생했습니다. 다시 한번 시도해주세요.")
            res.redirect('/log/epub')
        }

    },
    getEpub: function (req, res, next) {
        res.render('log/epubComplete', { user: req.user, msg: req.flash('msg'), notice: req.notice, data : req.session.epubData });
    },
    downloadEpub: async function (req, res, next) {

        const file = await logService.getFile(req.user.profile.id);
        const fileContents = Buffer.from(file, "binary");
        const readStream = new stream.PassThrough();
        readStream.end(fileContents);

        fileName =encodeURI(req.session.epubData.title+"__휘핑.epub", "UTF-8");
        res.set('Content-disposition', 'attachment; filename=' + fileName);
        res.set('Content-Type', 'text/plain');
        readStream.pipe(res);
    },

    previewEpub: function (req, res, next) {
        const previewResult = logService.getPreviewResult(req.body);
        res.send(JSON.stringify({code:200, msg: "success",preview: previewResult}))
    },


    startPage: function (req, res, next) {
        res.render('log/getPageLog', { user: req.user, msg: req.flash('msg'), notice: req.notice });
    },

    postPage: async function (req, res, next) {
        try{
            req.session.epubData = await logService.getEpubData(req.body, req.file, req.user.profile);
            req.flash('msg',"EPUB 제작이 완료되었습니다.")
            res.redirect('/log/epub/complete')
        }catch(err){
            delete req.session.epubData
            await ErrorModel.catchError(err, Util.ip(req));
            req.flash('msg',"오류가 발생했습니다. 다시 한번 시도해주세요.")
            res.redirect('/log/epub')
        }

    },
    getPage: function (req, res, next) {
        let epub_data =req.session.epubData
        if (epub_data)
        res.render('log/epubComplete', { user: req.user, msg: req.flash('msg'), notice: req.notice, data : epub_data });
        else
            res.redirect('/log/epub')
    },


    previewPage: function (req, res, next) {
        const previewResult = logService.getPreviewResult(req.body);
        res.send(JSON.stringify({code:200, msg: "success",preview: previewResult}))
    },




}

module.exports = logController;