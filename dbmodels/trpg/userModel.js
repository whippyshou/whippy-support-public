const mongoose = require("mongoose");
const aggregatePaginate = require("mongoose-aggregate-paginate-v2");



const UserSchema = new mongoose.Schema({
    id: String,
    ip:String,
    name: String,
    membership: {type:Boolean, default:false},
    email: String,
    code: String,
    create_at:  { type: Date, default: Date.now },
    last_visit:  { type: Date, default: Date.now },
    class:{type:String, default: "FREE"}
});


UserSchema.plugin(aggregatePaginate);
UserSchema.statics.getList = async function (num, query, keyword) {

  const options = {
    page: num,
    limit: 20
  };

  const search_keyword = keyword ||  "";
  const myAggregate = this.aggregate([{ $sort: { create_at: -1 } },
    { $match: { $and: [ { $or: [{ "ip": { $regex: search_keyword, $options: 'i' } },{ "username": { $regex: search_keyword, $options: 'i' } },{ "name": { $regex: search_keyword, $options: 'i' } },{ "email": { $regex: search_keyword, $options: 'i' } }, { "code": { $regex: search_keyword, $options: 'i' } }, { "username": { $regex: search_keyword, $options: 'i' } } ] } , query
  ] }}]);

  return await this.aggregatePaginate(myAggregate, options);
}

UserSchema.statics.updateUser = async function (id) {
  const data = await this.findOne({ id: id });
  if (!data.membership){
    data.membership = true;
    data.class = "MEMBERSHIP"

  }
  else{
    data.membership = false;
    data.class="FREE"
  }
  return await data.save();
};

UserSchema.statics.saveUser = async function (id, data) {
    data.last_visit = new Date()
    return await this.findOneAndUpdate({ id: id }, data, { upsert: true, returnNewDocumnet:true , new:true})
  };

const UserModel = mongoose.model("users", UserSchema);
module.exports = UserModel;
