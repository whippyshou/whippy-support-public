const fs = require('fs');
require("dotenv").config();

const privateKey = fs.readFileSync(process.env.PRIVATEKEY)
const certificate = fs.readFileSync( process.env.CERTIFICATE)
const ca = fs.readFileSync( process.env.CA)


credentials = { key: privateKey, cert: certificate, ca: ca }

