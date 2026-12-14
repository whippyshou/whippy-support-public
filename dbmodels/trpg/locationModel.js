var mongoose = require("mongoose");

const LocationSchema = new mongoose.Schema({
    id: String,
    username: String,
    name:String,
    exlocation:String,
    nowlocation:String,
    timestamp: { type: Date, default: Date.now },
});

LocationSchema.statics.saveLocation = async function (user,data) {
    await new this({
        id: user.profile.id,
        username:  user.profile.username,
        name:user.profile.displayName,
        exlocaton: user.profile._json.location,
        nowlocation:data
    }).save()
  };
  

const LocationModel = mongoose.model("locations", LocationSchema);

module.exports = LocationModel;
