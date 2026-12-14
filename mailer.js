mailer = require('./config/trpg/mailconfig.js');
creds = require("./config/trpg/google-key.json");
const { GoogleSpreadsheet } = require('google-spreadsheet');
const Util = require('./services/trpg/utilService.js');

var doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID);

SHEET_ID = 55684909;
SHEET_LIST = ['이메일 주소', '트위터 아이디', '전송', '보안코드', '타임스탬프', '전송일자']

console.log("mailer Connected...")

setInterval(issued_code, 30000);

async function issued_code() {
    try {
        await doc.useServiceAccountAuth(creds);
        await doc.loadInfo();
        const sheet = doc.sheetsById[SHEET_ID];
        await sheet.loadCells({})

        const member_list = await get_id_list(sheet);

        for await (const element of member_list) {

            const secretCode = Util.getCode();

            await CodeModel.findOneAndUpdate({ email: element['이메일 주소'] }, { username: element['트위터 아이디'].replace("@", ""), code: secretCode, class: "MEMBERSHIP" }, { upsert: true, returnNewDocumnet: true, new: true })

            await save_value(element['이메일 주소'], '보안코드', secretCode, SHEET_LIST, sheet);
            await save_value(element['이메일 주소'], '전송', '완료', SHEET_LIST, sheet);
            await save_value(element['이메일 주소'], '전송일자', new Date().toLocaleString('ko-KR'), SHEET_LIST, sheet);

            let emailParam = {
                toEmail: element['이메일 주소'].trim(),
                subject: '휘핑 서포트 서비스 인증 코드 발급 안내',
                text_title: '멤버십 인증 코드 발급 안내',
                text: mailer.getMailForm('안녕하세요. 휘핑입니다.<br>멤버십 등록을 위해 필요한 인증 코드는 다음과 같습니다.') + `<div class="code" style="font-size:50px; 
                font-weight: 700;
                text-align: center;
                color: black;
                margin: 10px;">`+ secretCode + `</div>` + mailer.getMailForm(`멤버십 등록시 코드를 발급받은 메일을 함께 입력해주세요. 인증 코드는 소유하고 계신 트위터 계정에 갯수 제한 없이 등록할 수 있습니다.`) + mailer.getMailForm(`감사합니다. <br><b>휘핑</b>`)
            };

            await mailer.sendGmail(emailParam)

        }
    } catch (err) {
        ErrorModel.catchError(err, "mailer")
    }
}
async function get_id_list(sheet) {
    const rows = await sheet.getRows();
    var slice_array = [];
    rows.forEach(async function (element, index) {
        if (element['이메일 주소']) {
            if (element['전송'] != '완료')
                slice_array.push(element)
        }
    });
    return slice_array;
}

async function save_value(id, stat, value, list, sheet) {
    await sheet.loadCells({ endColumnIndex: list.length })
    for (var i = 1; i < sheet._cells.length; i++) {
        if (sheet.getCell(i, 0).value) {
            if (sheet.getCell(i, 0).value.toLowerCase().trim() == id.toLowerCase()) {
                sheet.getCell(i, list.indexOf(stat)).value = (value);
                await sheet.getCell(i, list.indexOf(stat)).save()
            }
        }
    }
}

