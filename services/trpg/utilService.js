const crypto = require("crypto");

const Util = {

  date: function () {
    const date = new Date()
    return date.toLocaleDateString('ko-KR')

  },

  time: function () {
    const date = new Date()
    return date.toLocaleTimeString('ko-KR')

  },
  yesterday: function () {
    let date = new Date()
    date.setDate(date.getDate() - 1);
    return date.toLocaleDateString('ko-KR')
  },

  //초 함수
  delay: function (time) {
    return new Promise(resolve => {
      setTimeout(function () {
        resolve();
      }, time)
    })
  },

  ip: function (req) {
    let clientip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    return clientip;
  },

  getNotice: function (data, id) {

    let notice_index = data.map(function (key) { return key['id'] }).indexOf(id);
    if (notice_index != -1 && data[notice_index].active) {
      return data[notice_index].text
    }
    else {
      return ""
    }

  },


  splitTrim: function (text, seperator) {
    if (text)
      return text.split(seperator).map(item => item.trim());
    else
      return [];
  },
  getStatusId: function (text) {
    if (text)
      return text.split(',').map((item) => {
        return String(item.trim().match(/status\/[0-9]+/i)).replace("status/", "")
      });
    else
      return [];
  },
  getCode: function(){
    let shasum = crypto.createHash("sha512");
    shasum.update(String(new Date().getTime()));
    return shasum.digest("hex").toUpperCase().substring(0, 6);
  }
  ,
  getUUID: function(){
    let shasum = crypto.createHash("sha512");
    shasum.update(String(new Date().getTime()));
    return shasum.digest("hex")
  }
}

module.exports = Util;