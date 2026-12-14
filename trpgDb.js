const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect('mongodb://whippy:'+process.env.DB_PASS+'@'+ process.env.DB_HOST+':27017/admin', { dbName: 'whippy_support' }).then(() => {
    console.log('MongoDB Connected...');
}).catch((err) => {
    console.log(err);
})
