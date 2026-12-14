var twit = require('twit');
const { Progress } = require('express-progressbar');
const StatusModel = require('../../dbmodels/trpg/statusModel');
const FavoriteModel = require('../../dbmodels/trpg/favoriteModel');
const LocationModel = require('../../dbmodels/trpg/locationModel');
const ErrorModel = require('../../dbmodels/trpg/errorModel');
const Util = require('./utilService');
const TwitErrorModel = require('../../dbmodels/trpg/twitErrorModel');

const Model = { favorite: FavoriteModel, status: StatusModel };

const twitService = {
    getTwitRecord: async function (user, type) {
        return await Model[type].find({ id: user ? user.profile.id : null }).sort({ timestamp: -1 }).limit(1)
    },

    changeLocation: function (user, location) {

        return new Promise(function (resolve, reject) {
            const client = new twit({
                consumer_key: Token.appCONSUMER,
                consumer_secret: Token.appSECRET,
                access_token: user.token,
                access_token_secret: user.tokenSecret
            });

            if (!user.membership) {
                reject(new Error(401))
            }
            else {
                client.post('account/update_profile', {
                    location: location
                }, async function getData(err, data, response) {
                    try {
                        await LocationModel.saveLocation(user, data.location);
                        resolve(data.location)
                    } catch (err) {
                        reject(err)
                    }
                })
            }
        });
    },

    getTwitListProgress: function (user, type, p) {
        return new Promise((resolve, reject) => {

            let twit_list = [];
            let endpoint = type == 'favorite' ? 'favorites/list' : 'statuses/user_timeline'

            const client = new twit({
                consumer_key: Token.appCONSUMER,
                consumer_secret: Token.appSECRET,
                access_token: user.token,
                access_token_secret: user.tokenSecret
            });

            client.get(endpoint, { id_str: user.profile.id, count: 200 }, async function getData(err, data, response) {
                if (err) {
                    reject(err);
                }
                else {
                    p.update(twit_list.length, { cnt: twit_list.length });

                    for await (const element of data) {
                        if (JSON.stringify(twit_list[twit_list.length - 1]) != JSON.stringify(element)) {
                            twit_list.push(element);

                        }
                    }
                    if (data.length > 1) {
                        await Util.delay(100);
                        let max_id = data[data.length - 1].id_str
                        client.get(endpoint, { id_str: user.profile.id, max_id: max_id, count: 200 }, getData);
                    }
                    else {
                        resolve(twit_list);
                    }
                }
            })
        })

    },

    getTwitOption: async function (user, type, option) {

        const client = new twit({
            consumer_key: Token.appCONSUMER,
            consumer_secret: Token.appSECRET,
            access_token: user.token,
            access_token_secret: user.tokenSecret
        });

        let chat_list = []
        let tag_list = []
        let favorite_list_id = []

        let mode = option.mode_night ? "_night" : ""

        if (type == 'status' && option['favorite' + mode])
            favorite_list_id = await getFavoriteIdList(client);
        if (type == 'status' && option['chat' + mode] && option['chat' + mode].trim() && user.membership)
            chat_list = await getChatList(Util.getStatusId(option['chat' + mode]), client)
        if (type == 'favorite' && option['chat' + mode].trim())
            chat_list = Util.getStatusId(option['chat' + mode])
        if (option['tag' + mode] && option['tag' + mode].trim())
            tag_list = Util.splitTrim(option['tag' + mode], ",")

        return { chat_list: chat_list, tag_list: tag_list, favorite_list_id: favorite_list_id }

    },

    PostDeleteNight: function (item, index, user, option, list, type) {
        return new Promise(async resolve => {

            const client = new twit({
                consumer_key: Token.appCONSUMER,
                consumer_secret: Token.appSECRET,
                access_token: user.token,
                access_token_secret: user.tokenSecret
            });


            let url = type == 'favorite' ? 'favorites' : 'statuses'
            let target_id = null;
            let flag = 1;

            if (index <= (parseInt(option.recent_night) - 1) || (option.media_night && item.entities.media) || (list.favorite_list_id.indexOf(item.id_str) != -1) || (option.my_night && item.user.id_str == user.profile.id) || (option.my_night && item.user.id_str == user.profile.id) || (option.rt_night && parseInt(item.retweet_count) > 0) || (option.mention_night && item.text.match(/@[\w]+\s/g)) || tag_check(list.tag_list, item.text) || (list.chat_list.indexOf(item.id_str) != -1)) {
                target_id = item.id_str
            }

            if (target_id != null) {
                client.post(url + '/destroy', { id: item.id_str }, async function (err, data, response) {
                    let flag_text = "트윗이 삭제되었습니다."
                    if (err) {
                        await TwitErrorModel.catchError(err, new Error("postDeleteNight").stack, user.profile.username);
                        flag_text = "오류가 발생했습니다."
                        flag = 0;
                    }
                    resolve({ flag: flag, flag_text: flag_text, data: { create_at: item.create_at, text: item.text, retweet_count: item.retweet_count, favorite_count: item.favorite_count, user: { name: item.user.name, screen_name: item.user.screen_name, protected: item.user.protected, profile_image_url: item.user.profile_image_url } } })

                });
            }
            else {
                await Util.delay(100)
                flag = -1;
                resolve({ flag: flag, flag_text: "조건에 맞아 삭제되지 않았습니다.", data: { create_at: item.create_at, text: item.text, retweet_count: item.retweet_count, favorite_count: item.favorite_count, user: { name: item.user.name, screen_name: item.user.screen_name, protected: item.user.protected, profile_image_url: item.user.profile_image_url } } })
            }
        });
    },

    PostDelete: function (item, index, user, option, list, type) {

        return new Promise(async resolve => {
            const client = new twit({
                consumer_key: Token.appCONSUMER,
                consumer_secret: Token.appSECRET,
                access_token: user.token,
                access_token_secret: user.tokenSecret
            });
            let url = type == 'favorite' ? 'favorites' : 'statuses'
            let flag = 1;


            if ((index >= (parseInt(option.recent))) && (!(option.media && item.entities.media)) && !(option.my && item.user.id_str == user.profile.id) && !(option.rt && parseInt(item.retweet_count) > 0) && (list.favorite_list_id.indexOf(item.id_str) == -1) && (!(option.mention && item.text.match(/@[\w]+\s/g))) && (!tag_check(list.tag_list, item.text)) && (list.chat_list.indexOf(item.id_str) == -1)) {
                client.post(url + '/destroy', { id: item.id_str }, async function (err, data, response) {

                    let flag_text = "트윗이 삭제되었습니다."
                    if (err) {
                        await TwitErrorModel.catchError(err, new Error("postDelete").stack, user.profile.username);
                        flag_text = "오류가 발생했습니다."
                        flag = 0;
                    }
                    resolve({ flag: flag, flag_text: flag_text, data: { create_at: item.create_at, text: item.text, retweet_count: item.retweet_count, favorite_count: item.favorite_count, user: { name: item.user.name, screen_name: item.user.screen_name, protected: item.user.protected, profile_image_url: item.user.profile_image_url } } })
                });
            }
            else {
                await Util.delay(100)
                flag = -1;
                resolve({ flag: flag, flag_text: "조건에 맞아 삭제되지 않았습니다.", data: { create_at: item.create_at, text: item.text, retweet_count: item.retweet_count, favorite_count: item.favorite_count, user: { name: item.user.name, screen_name: item.user.screen_name, protected: item.user.protected, profile_image_url: item.user.profile_image_url } } })
            }
        });
    },

    PostDeleteEnd: function (user, cnt, option, type) {

        return new Promise(async (resolve) => {

            await Model[type].saveData(user, cnt, option)

            const client = new twit({
                consumer_key: Token.appCONSUMER,
                consumer_secret: Token.appSECRET,
                access_token: user.token,
                access_token_secret: user.tokenSecret
            });



            if (option.post_status) {
                let keyword = type == "favorite" ? "마음" : "트윗"
                client.post('statuses/update', { status: "괜찮겠어? 나는 " + keyword + " 청소를 멈추지 않는 버스터즈인데... #크림버스터즈 #" + keyword + "청소기\n\n https://trpg.whippy.kr/twit" }, function (err, data, response) {

                });
            }

            client.get('users/show', { user_id: user.profile.id }, function (err, data, response) {
                if (!err)
                    resolve(data)
                else
                    resolve()
            });
        });

    }
}
//---------------------------------


function getFavoriteIdList(client) {
    return new Promise(resolve => {
        let favoritelist = [];
        client.get('favorites/list', { count: 200 }, async function getData(err, data, response) {
            if (err) {
                console.log(err)
            }
            else {
                for await (const element of data) {
                    if (JSON.stringify(favoritelist[favoritelist.length - 1]) != JSON.stringify(element)) {
                        favoritelist.push(element.id_str);
                    }
                }
                if (data.length > 1) {
                    let max_id = data[data.length - 1].id_str
                    client.get('favorites/list', { max_id: max_id, count: 200 }, getData);
                }
                else
                    resolve(favoritelist)
            }
        })
    });
}


async function getChatList(data, client) {
    let list = data;
    for await (const element of data) {
        const chat_list = await getChatData(element, client)
        list = list.concat(chat_list)
    }
    return (list);
}

function getChatData(id, client) {
    return new Promise((resolve, reject) => {
        let list = []
        client.get('statuses/show', { id: id }, async function getData(err, data, response) {
            if (err) {
                reject(err)
            }
            else {
                if (data.in_reply_to_status_id_str != null) {
                    list.push(data.in_reply_to_status_id_str)
                    client.get('statuses/show', { id: data.in_reply_to_status_id_str }, getData);
                }
                else {
                    resolve(list)
                }
            }
        })
    });
}


function tag_check(list, text) {
    for (element of list) {
        if (text.indexOf(element) != -1) {
            return true;
        }
    }
    return false;
}


module.exports = twitService;