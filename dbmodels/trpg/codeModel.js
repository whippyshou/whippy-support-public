const mongoose = require("mongoose");
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");

const CodeSchema = new mongoose.Schema({
    email: String,
    username:String,
    code: String,
    create_at: { type: Date, default: Date.now },
    class:String,
    id_list: Array,
    username_list: Array,
    admin:{type:Boolean, default:false}
});


CodeSchema.plugin(aggregatePaginate);
CodeSchema.statics.getList = async function (num, keyword) {

  const options = {
    page: num,
    limit: 20
  };

  const search_keyword = keyword ||  "";
  const myAggregate = this.aggregate([{ $sort: { create_at: -1 } },
    { $match: { $or: [{ "username": { $regex: search_keyword, $options: 'i' } },{ "class": { $regex: search_keyword, $options: 'i' } },{ "email": { $regex: search_keyword, $options: 'i' } }, { "code": { $regex: search_keyword, $options: 'i' } }, { "username_list": { $regex: search_keyword, $options: 'i' } } ] } 
  }]);

  return await this.aggregatePaginate(myAggregate, options);
}


const CodeModel = mongoose.model("codes", CodeSchema);
module.exports = CodeModel;
