var wrap = require('word-wrap');
var Josa = require('./josaService');
var Crawler = require("crawler");

const descService = {

    script: function (data) {
        let scriptData = {
            title: data.title || '무제',
            author: data.author || "미상",
            gmpc: data.gmpc || 'KPC',
            pc: data.pc || '탐사자',
            desc: data.desc || false,
            text: []
        }
        let preText = preScript(data.text, scriptData.gmpc, scriptData.pc).match(/[^.?!]+[.!?]+[\])'"`]*/g);
        const textList = preText || [];

        for (element of textList) {
            if (data.word != 60) {
                let temp_sentence = wrap(element + " \n ", { width: data.word, indent: '' }).match(/.*\n/g);
                for (sentence of temp_sentence)
                    scriptData.text.push(sentence.replace(" \n", "").trim())
            }
            else {
                scriptData.text.push(element.trim());
            }
        }
        return scriptData;
    },

    macro: async function (macroData, user) {

        let action = "?{휘핑 매크로"
        let line = [];

        try {
            const url_list = macroData.url.replace(/\s/gi, "").split(',')
            const url_list_raw = (user == undefined || user.membership == false) ? url_list.slice(0, 5) : url_list;
            const crawling_list = url_list_raw ? await crawling(url_list_raw) : []

            for (element of crawling_list) {
                line.push({ link: element.link, title: element.name, script: "[" + element.name + "](" + element.link + ")" })
                action = action + "|" + element.name + ",[" + element.name + "](" + element.link + ")"
            }
            line.sort(sortTitle);
            return ({ line: line, action: action + "}", desc: macroData.desc || false })
        } catch (err) {
            throw (err);
        }
    }
}
function sortTitle(a, b) {
    return (a.title < b.title) ? -1 : (a.title > b.title) ? 1 : 0;
}
function crawling(url_list) {

    return new Promise(function (resolve, reject) {
        let macro_list = []
        let cnt = 0;

        var c = new Crawler({
            retries: 0,
            callback: function (err, res, done) {
                if (!err) {
                    try {
                        var $ = res.$;
                        let macro_item = {}
                        const $meteList = $('meta');
                        $meteList.each(function () {
                            if ($(this).attr('property') == 'og:title') {
                                macro_item.name = $(this).attr('content').replace(/.(jpg|png|jpeg|gif)/gi, "")
                            }
                            else if ($(this).attr('property') == 'og:url') {
                                macro_item.link = String($(this).attr('content').match(/.+\/view/)).replace("https://drive.google.com/file/d/", "https://drive.usercontent.google.com/download?id=").replace("/view","&export=view&authuser=0#.png")
                            }
                        });
                        if (Object.keys(macro_item).length > 1) {
                            macro_list.push(macro_item)
                        } else {
                            reject(new Error("limit"))
                        }

                    } catch (err) {
                        reject(err)
                    }
                }
                else {
                    reject(err)
                }
                done();
                cnt++;

                if (cnt == url_list.length)
                    resolve(macro_list)
            }
        });
        if (url_list)
            c.queue(url_list);
        else
            resolve([])
    });
}
function preScript(text, kpc_name, pc_name) {
    return text.replace(/KPC는/gi, Josa.r(kpc_name, '은/는')).replace(/KPC은/gi, Josa.r(kpc_name, '은/는')).replace(/KPC이/gi, Josa.r(kpc_name, '이/가')).replace(/KPC가/gi, Josa.r(kpc_name, '이/가')).replace(/KPC을/gi, Josa.r(kpc_name, '을/를')).replace(/KPC를/gi, Josa.r(kpc_name, '을/를')).replace(/KPC와/gi, Josa.r(kpc_name, '와/과')).replace(/KPC과/gi, Josa.r(kpc_name, '와/과')).replace(/kpc는/gi, Josa.r(kpc_name, '은/는')).replace(/kpc은/gi, Josa.r(kpc_name, '은/는')).replace(/kpc이/gi, Josa.r(kpc_name, '이/가')).replace(/kpc가/gi, Josa.r(kpc_name, '이/가')).replace(/kpc을/gi, Josa.r(kpc_name, '을/를')).replace(/kpc를/gi, Josa.r(kpc_name, '을/를')).replace(/kpc와/gi, Josa.r(kpc_name, '와/과')).replace(/kpc과/gi, Josa.r(kpc_name, '와/과')).replace(/KPC/gi, kpc_name).replace(/kpc/gi, kpc_name).replace(/탐사자는/gi, Josa.r(pc_name, '은/는')).replace(/탐사자은/gi, Josa.r(pc_name, '은/는')).replace(/탐사자이/gi, Josa.r(pc_name, '이/가')).replace(/탐사자가/gi, Josa.r(pc_name, '이/가')).replace(/탐사자을/gi, Josa.r(pc_name, '을/를')).replace(/탐사자를/gi, Josa.r(pc_name, '을/를')).replace(/탐사자와/gi, Josa.r(pc_name, '와/과')).replace(/탐사자과/gi, Josa.r(pc_name, '와/과')).replace(/PC는/gi, Josa.r(pc_name, '은/는')).replace(/PC은/gi, Josa.r(pc_name, '은/는')).replace(/PC이/gi, Josa.r(pc_name, '이/가')).replace(/PC가/gi, Josa.r(pc_name, '이/가')).replace(/PC을/gi, Josa.r(pc_name, '을/를')).replace(/PC를/gi, Josa.r(pc_name, '을/를')).replace(/PC와/gi, Josa.r(pc_name, '와/과')).replace(/PC과/gi, Josa.r(pc_name, '와/과')).replace(/pc는/gi, Josa.r(pc_name, '은/는')).replace(/pc은/gi, Josa.r(pc_name, '은/는')).replace(/pc이/gi, Josa.r(pc_name, '이/가')).replace(/pc가/gi, Josa.r(pc_name, '이/가')).replace(/pc을/gi, Josa.r(pc_name, '을/를')).replace(/pc를/gi, Josa.r(pc_name, '을/를')).replace(/pc와/gi, Josa.r(pc_name, '와/과')).replace(/pc과/gi, Josa.r(pc_name, '와/과')).replace(/PC/gi, pc_name).replace(/pc/gi, pc_name).replace(/탐사자/gi, pc_name).replace(/\.\.+/g, "……").replace(/\…\./g, "…").replace(/\…\s/g, "….").replace(/\!\!+/g, "!").replace(/\?\?+/g, "?").replace(/\“+/g, "\"").replace(/\”+/g, "\"").replace(/\‘+/g, "\'").replace(/\’+/g, "\'").replace(/\,\s+/g, ",").replace(/\,/g, ", ").replace(/\!\s+/g, "!").replace(/\?\s+/g, "?").replace(/\.\s+/g, ".").replace(/\.\s+/g, ".").replace(/\n/g, "").replace(/\r/g, "");
}

module.exports = descService;