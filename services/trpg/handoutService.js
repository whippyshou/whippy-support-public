const HandoutModel = require("../../dbmodels/trpg/handoutModel");


const handOutService = {

    isHandOutPermission: async function (id,user,login) {
        const handoutElement = await HandoutModel.getHandOutData(id);
        if(!handoutElement){
            throw (new Error("잘못된 경로"))    
        }
        else if (handoutElement.inactive) {
            throw (new Error("정비"))
        }
        else if (handoutElement.bill || login || (user != undefined && (user.class == ADMIN || (handoutElement.user.indexOf(user.profile.id) != -1 && user.membership)))) {
            return true;
        }
        else {
            return false;
        }
    },

    isHandOutLogin: async function(id,user,login) {

        const handoutData = await HandoutModel.getHandOutData(id)
        if (!handoutData || handoutData.inactive) {
            throw (new Error("잘못된 경로"))
        }
        else if (login || handoutData.bill || (user && handoutData.user.indexOf(user.profile.id) != -1 && user.membership) || (user && user.class == ADMIN))
            return true

        else
            return false

    },
    checkHandOutPwd: async function  (id,user,login,pwd)  {

        const handoutElement = await HandoutModel.getHandOutData(id)
        console.log(handoutElement)
        if (handoutElement.inactive) {
            throw (new Error("정비"))
        }
        else if (handoutElement.bill || login || pwd == handoutElement.pwd) {
            if (user && user.membership) {
                if(handoutElement.user.indexOf(user.profile.id)==-1){
                    handoutElement.user.push(user.profile.id);
                    handoutElement.username.push(user.profile.username);
                     await handoutElement.save();
                }
            }
              return true;
        }
        else {
            return false;
        }
        
    },


    makeHandOut: function (id, user, handoutData){
        var list = [];
        var title_list = [];

        console.log(handoutData)
        if ((!user || !user.membership)&& Array.isArray(handoutData.num)) {
            handoutData.title = handoutData.title.slice(0, 5);
            handoutData.trigger = handoutData.trigger.slice(0, 5);
            handoutData.desc = handoutData.desc.slice(0, 5);
            handoutData.num = handoutData.num.slice(0, 5);
        }

        if (Array.isArray(handoutData.num)) {
            for (var i = 0; i < handoutData.num.length; i++) {
                let form = Template[id][handoutData.num[i]];
                list.push(form.replace("이름", handoutData.title[i]).replace("트리거", handoutData.trigger[i]).replace("내용", handoutData.desc[i]));
                title_list.push(handoutData.title[i]);
            }
           return { title: title_list, list: list }

        }
        else {

            let form = Template[id][handoutData.num];
            return { title: [handoutData.title], list: [form.replace("이름", handoutData.title).replace("트리거", handoutData.trigger).replace("내용", handoutData.desc)]}

        }

    }
}

module.exports = handOutService;