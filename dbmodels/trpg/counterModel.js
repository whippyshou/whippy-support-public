var mongoose = require("mongoose");

const CounterSchema = new mongoose.Schema({
    url:String,
    timestamp: { type: Date, default: Date.now },
    today:Number,
    total:Number
});



CounterSchema.statics.visitorCount = async function (url) {

    let date = new Date((new Date()).toLocaleDateString('ko-Kr'))
    let yesterday = new Date((new Date()).toLocaleDateString('ko-Kr'))
    yesterday.setDate(yesterday.getDate() -1);

    const lastCounter = await this.findOne({timestamp:yesterday, url:url}).exec();
    const todayCounter = await this.findOne({timestamp:date, url:url}).exec();

    const totalCnt = lastCounter ? lastCounter.total : 0

    if(!todayCounter){
        await new this({
            url:url,
            timestamp: date,
            today : 1,
            total : totalCnt+1
          }).save()
    }
    else{
        todayCounter.today++;
        todayCounter.total++;
        todayCounter.save()
    }

  };
  

const CounterModel = mongoose.model("counters", CounterSchema);
module.exports = CounterModel;
