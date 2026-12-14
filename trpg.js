const express = require('express');
var app = express();
env = require("./config/trpg/env");
const config = require("./config/trpg/config");
Db = require('./trpgDb');
Mailer = require('./mailer');

var passport = require('passport');
var Strategy = require('passport-google-oauth2').Strategy;
const flash = require('connect-flash');

passport.use(new Strategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/oauth/callback',
    passReqToCallback: true
},
    function (request, accessToken, refreshToken, profile, cb) {
        console.log(profile)
        user = { profile: profile }
        return cb(null, user);
    })
);

passport.serializeUser(function (user, cb) {
    cb(null, user);
});

passport.deserializeUser(function (obj, cb) {
    cb(null, obj);
});

app.set('views', __dirname + '/views/trpg');
app.set('view engine', 'ejs');

app.use(require('morgan')('combined'));
app.use(require('body-parser').urlencoded({ limit: "100mb", extended: true }));
app.use(require('body-parser').json({ limit: "100mb" }));
app.use(require('cookie-parser')());

app.use(require('express-session')({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: true }));
app.use(express.static('public/trpg'));
app.use('/file', express.static(__dirname + '/asset/trpg/file'));


app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

app.use(middleWare.goToSecure);
app.use(middleWare.getNotice);

const index = require('./routes/trpg/index');
app.use('/', index);

const desc = require('./routes/trpg/desc');
app.use('/desc', desc);

const auth = require('./routes/trpg/oauth')(passport);
app.use('/oauth', auth);

const twit = require('./routes/trpg/twit');
app.use('/twit', twit);

const handout = require('./routes/trpg/handout');
app.use('/handout', handout);

const log = require('./routes/trpg/log');
app.use('/log', log);

app.use(async function (err, req, res, next) {
    await ErrorModel.catchError(err, Util.ip(req));
    res.redirect('/error');
})

app.get('/error', function (req, res) {
    res.render('index/error');
});

app.use(function (req, res, next) {
    res.status(404).redirect('/error');
});


module.exports = app;