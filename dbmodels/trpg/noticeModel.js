var mongoose = require("mongoose");


const NoticeSchema = new mongoose.Schema({
  type:String,
  id:String,
  title:String,
  text:String,
  active:Boolean,
  summary:String
});

const Notice = mongoose.model("notices", NoticeSchema);
module.exports = Notice;
