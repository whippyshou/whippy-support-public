const BoardModel = require("../../dbmodels/trpg/boardModel");
const CodeModel = require("../../dbmodels/trpg/codeModel");
const ErrorModel = require("../../dbmodels/trpg/errorModel");
const UserModel = require("../../dbmodels/trpg/userModel");

const oauthService = {

    isUserCheck: async function (req) {
        try {
            const user = await UserModel.saveUser(req.user.profile.id,
                {
                    name: req.user.profile.displayName,
                    ip: Util.ip(req),
                    email :  req.user.profile.email
                })
                
            req.flash('msg', "로그인 완료")

            req.user.ip =  user.ip;
            req.user.membership = user.membership;
            req.user.class =  user.class;
            return true;

        } catch(err) {
            await ErrorModel.catchError(err, Util.ip(req))
            req.flash('msg', "로그인 중 오류가 발생했습니다. 다시 한번 로그인을 진행해주세요.")
            return false;
        }

    },

    isCodeCheck: async function (req) {
        try {
            const code = await CodeModel.findOne({ code: req.body.code, email: req.body.email });
            if (code) {
                const user = await UserModel.saveUser(req.user.profile.id,
                    {
                        membership: true,
                        class: code.class,
                        ip: Util.ip(req),
                        code: code.code,
                        email: code.email
                    })

                req.user.membership = user.membership;
                req.user.class = user.class;
                req.user.ip =  user.ip;
       
                req.flash('msg', "멤버십 등록이 완료되었습니다.")
                return true;

            }
            else {
                req.flash('msg', "코드나 이메일이 일치하지 않습니다.")
                return false;
            }
        } catch(err) {
            await ErrorModel.catchError(err, Util.ip(req))
            req.flash('msg', "등록 중 오류가 발생했습니다. 다시 한번 로그인을 진행해주세요.")
            return false;
        }
    },

    getCodeAgain: async function (req) {

        try {

            const user = await UserModel.findOne({ id: req.user.profile.id });
            const code = await CodeModel.findOne({ code: user.code, email: req.body.email });

            let emailParam = {
                toEmail: code.email.trim(),
                subject: '휘핑 서포트 서비스 인증 코드 재안내',
                text_title: '휘핑 서포트 서비스 인증 코드 찾기 안내',
                text: mailer.getMailForm('안녕하세요. 휘핑입니다.<br>해당 계정의 이메일로 등록된 코드는 다음과 같습니다.') + `<div class="code" style="font-size:50px; 
                        font-weight: 700;
                        text-align: center;
                        color: black;
                        margin: 10px;">`+ code.code + `</div>` + mailer.getMailForm(`멤버십 등록시 코드를 발급받은 메일을 함께 입력해주세요. 인증 코드는 소유하고 계신 트위터 계정에 갯수 제한 없이 등록할 수 있습니다.`) + mailer.getMailForm(`감사합니다. <br><b>휘핑</b>`)
            };
            await mailer.sendGmail(emailParam);
            return { code: 200, msg: "기입하신 이메일로 코드를 전송했습니다." };

        } catch (err){
            await ErrorModel.catchError(err, Util.ip(req))
            return { code: 401, msg: "오류가 발생했습니다." };
        }


    },
    recommand: async function (req) {

        let new_board = new BoardModel({
            id: req.user.profile.id,
            username: req.user.profile.username,
            name:req.user.profile.displayName,
            type: req.body.type,
            title: req.body.title,
            text: req.body.text,
            email: req.body.email,
            ip: Util.ip(req),
            membership: req.user.membership,
            class: req.user.class
        });
        await new_board.save();
    }

}


module.exports = oauthService;