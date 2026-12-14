require("dotenv").config();

//사용하는 Util과 변수
Template = require("./template");

Token = {
    appCONSUMER: process.env.appCONSUMER,
    appSECRET: process.env.appSECRET
}

//DB모델
NoticeModel = require("../../dbmodels/trpg/noticeModel");
CodeModel = require("../../dbmodels/trpg/codeModel");
UserModel = require("../../dbmodels/trpg/userModel");
HandoutModel = require("../../dbmodels/trpg/handoutModel");
StatusModel = require("../../dbmodels/trpg/statusModel");
FavoriteModel = require("../../dbmodels/trpg/favoriteModel");
LocationModel = require("../../dbmodels/trpg/locationModel");
BoardModel = require("../../dbmodels/trpg/boardModel");
CounterModel = require("../../dbmodels/trpg/counterModel");
VisitorModel = require("../../dbmodels/trpg/visitorModel");
ErrorModel = require("../../dbmodels/trpg/errorModel");

//클래스명
ADMIN = "ADMIN"
FREE = "FREE"
MEMBERSHIP = "MEMBERSHIP"
TESTER = "TESTER"
CODE_CLASS = MEMBERSHIP;

TESTER_PWD = process.env.TESTER_PWD

//미들웨어
middleWare = require("../../middlewares/trpg/middleWare");

//controller
indexController = require("../../controllers/trpg/indexController");
descController = require("../../controllers/trpg/descController");
handOutController = require("../../controllers/trpg/handoutController");
twitController = require("../../controllers/trpg/twitController");
oauthController = require("../../controllers/trpg/oauthController");
adminController = require("../../controllers/trpg/adminController");
logController = require("../../controllers/trpg/logController");

//서비스
descService = require('../../services/trpg/descService');
handOutService = require('../../services/trpg/handoutService');
twitService = require('../../services/trpg/twitService');
oauthService = require('../../services/trpg/oauthService');
adminService = require("../../services/trpg/adminService");
logService = require("../../services/trpg/logService");

Util = require("../../services/trpg/utilService");

//Data
PRIVACY_HTML = 'privacy.html'
TERMS_HTML = 'terms.html'


