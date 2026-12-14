var mongoose = require("mongoose");

const VisitorSchema = new mongoose.Schema({
    url:String,
    timestamp: { type: Date, default: Date.now },
    ip:String
});



VisitorSchema.statics.visitorUrl = async function (url, ip) {

    await new this({
        url: url,
        ip: ip
    }).save()

};


const VisitorModel = mongoose.model("visitors", VisitorSchema);
module.exports = VisitorModel;
