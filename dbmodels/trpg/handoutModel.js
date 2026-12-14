var mongoose = require("mongoose");


const HandoutSchema = new mongoose.Schema({
  id: String,
  bill: Boolean,
  pwd: String,
  user: Array,
  username: Array,
  inactive: Boolean
});

HandoutSchema.statics.getHandOutData = async function (id) {
  return await this.findOne({ id: id }).exec();
};

HandoutSchema.statics.isList = async function (id) {
  let handoutlist = await this.find().exec();
  return handoutlist.map(function (d) { return d['id'] }).indexOf(id)
};

const HandoutModel = mongoose.model("handouts", HandoutSchema);
module.exports = HandoutModel;
