const mongoose = require("mongoose");
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");

const BoardSchema = new mongoose.Schema({
  id:String,
  username:String,
  name:String,
  type:String,
  title:String,
  text:String,
  ip:String,
  email:String,
  membership:Boolean,
  class:String,
  time: { type: Date, default: Date.now },
  confirm: { type: Boolean, default: false },
  answer:String
});

BoardSchema.plugin(aggregatePaginate);
BoardSchema.statics.getList = async function (num, keyword) {

  const options = {
    page: num,
    limit: 20
  };

  const search_keyword = keyword ||  "";
  const myAggregate = this.aggregate([{ $sort: { time: -1 } },
    { $match: { $or: [{ "username": { $regex: search_keyword, $options: 'i' } },{ "text": { $regex: search_keyword, $options: 'i' } },{ "email": { $regex: search_keyword, $options: 'i' } }, { "title": { $regex: search_keyword, $options: 'i' } } ] } 
  }]);

  return await this.aggregatePaginate(myAggregate, options);
}

const BoardModel = mongoose.model("boards", BoardSchema);

module.exports = BoardModel;
