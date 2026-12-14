var mongoose = require("mongoose");
var aggregatePaginate = require("mongoose-aggregate-paginate-v2");


const TwitErrorSchema = new mongoose.Schema({
  user:String,
  err:String,
  errstack:String,
  time: { type: Date, default: Date.now }
});


TwitErrorSchema.statics.catchError = async function (err,errstack,user) {
  console.log(err);
  await new this({
    user:user,
    err: err,
    errstack: errstack
  }).save()
};

const TwitErrorModel = mongoose.model("twiterrors", TwitErrorSchema);
module.exports = TwitErrorModel;
