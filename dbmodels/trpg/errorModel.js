var mongoose = require("mongoose");
var aggregatePaginate = require("mongoose-aggregate-paginate-v2");


const ErrorSchema = new mongoose.Schema({
  ip:String,
  err:String,
  errstack:String,
  time: { type: Date, default: Date.now }
});

ErrorSchema.plugin(aggregatePaginate);


ErrorSchema.statics.catchError = async function (err,ip) {
  console.log(err);
  await new this({
    ip:ip,
    err: err,
    errstack: err.stack
  }).save()
};


ErrorSchema.statics.getList = async function (num, keyword) {

  const options = {
    page: num,
    limit: 20
  };

  const search_keyword = keyword ? keyword : ""
  const myAggregate = this.aggregate([{ $sort: { time: -1 } },
     { $match: { $or: [{ ip : { $regex: search_keyword, $options: 'i' } } , { err: { $regex: search_keyword, $options: 'i' } } , { errstack: { $regex: search_keyword, $options: 'i' } }  ] } }]);
  return await this.aggregatePaginate(myAggregate, options);

}



const ErrorModel = mongoose.model("errors", ErrorSchema);

module.exports = ErrorModel;
