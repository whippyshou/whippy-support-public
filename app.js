
var express = require('express');
const vhost = require('vhost');
require("dotenv").config();
const http = require('http');
const https = require('https');

var app = express();
const trpg = require('./trpg');

const portenv = require("./config/trpg/https");

app.use(vhost('trpg.whippy.kr', trpg));
app.use(vhost('whippy.kr', trpg));
app.use(vhost('db.whippy.kr', trpg));
app.use(vhost('localhost', trpg));

const httpServer = http.createServer(app);
const httpsServer = https.createServer(credentials, app);

httpServer.listen(80,'0.0.0.0', () => {
	console.log('HTTP Server running on port 80');
});

httpsServer.listen(443, '0.0.0.0', () => {
	console.log('HTTPS Server running on port 443');
});