var mongoose = require("mongoose");

const FavoriteSchema = new mongoose.Schema({
    id: String,
    username: String,
    name: String,
    membership: Boolean,
    class: String,
    allcnt: Number,
    delcnt: Number,
    errcnt: Number,
    passcnt: Number,
    timestamp: { type: Date, default: Date.now },
    option: mongoose.Schema.Types.Mixed
});



FavoriteSchema.statics.saveData = async function (user, cnt, option) {
    await new this({
        id: user.profile.id,
        username: user.profile.username,
        name: user.profile.displayName,
        membership: user.membership,
        class: user.class,
        allcnt: cnt.allcnt,
        delcnt: cnt.delcnt,
        errcnt: cnt.errcnt,
        passcnt: cnt.passcnt,
        option: option
    }).save()
};



const FavoriteModel = mongoose.model("favorites", FavoriteSchema);

module.exports = FavoriteModel;
