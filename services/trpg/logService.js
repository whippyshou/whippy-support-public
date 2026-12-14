const epubUtil = require("./epubService");
const Jimp = require("jimp");

const path = require("path");
const { readFile, writeFile, mkdir, exists  } = require('fs');
const fs = require('fs-extra')

const { promisify } = require('util');
const readFileAsync = promisify(readFile);
const writeFileAsync = promisify(writeFile);

const moment = require('moment')

const logService = {
    getPreviewResult: function (data) {
        return epubUtil.preLog(data.log.replace("플레이 로그를 복사해주세요.", ""));
    },

    getEpubData : async function(data,file,profile){
        const userUUID = profile.id ;
        const userPath = path.join(__dirname, "../../asset/trpg/file/", userUUID)
        const epubPath = path.join(__dirname, "../../asset/trpg/epub/OEBPS")

        await fs.ensureDir(userPath)
        await fs.ensureDir(userPath+"/Text")
        await fs.ensureDir(userPath+"/Styles")

        const dateData = moment().format("YYYY. MM. DD")
        const userName = profile.displayName;

        let playerList = [];
        data.gmpc? playerList.push(data.gmpc) : false;
        data.pc? playerList.push(data.pc) : false;
        const player =  playerList.length? playerList.join(", ") : "미상"

        let addData = ''
        data.gmpc? addData = addData+ '<div class="info"><label class="by copy">GMPC</label><span class="data copy">'+ data.gmpc+ '</span></div>' : false;
        data.pc? addData = addData+ '<div class="info"><label class="by copy">PC</label><span class="data copy">'+ data.pc+ '</span></div>' : false;
        data.pc? addData = addData+ '<div class="info"><label class="by copy">TERM</label><span class="data copy">'+ data.term+ '</span></div>' : false;
        data.pc? addData = addData+ '<div class="info"><label class="by copy">TIME</label><span class="data copy">'+ data.time+ '</span></div>' : false;
  
        file? await saveImageFIle(file.buffer, userPath) : await nullImageFile({title:data.title||"무제", author: data.author||"미상", player:player},userPath);
        
        let logForm = await readFileAsync(epubPath+"/Text/log.xhtml", 'utf8');
        const logData =  epubUtil.preLog(data.log.replace(/플레이 로그를 복사해주세요./gi, ""));
        const logFile = logForm.replace(/본문/gi,logData).replace(/무제/gi,data.title||"무제")
        await writeFileAsync(userPath+'/Text/log.xhtml', logFile, 'utf8');

        let copyForm = await readFileAsync(epubPath+"/Text/copyright.xhtml", 'utf8');
        const copyFile = copyForm.replace(/무제/gi,data.title||"무제").replace(/미상/gi,data.author||"미상").replace(/아이디/gi,userName).replace(/날짜/gi,dateData).replace(/추가데이터/gi,addData)
        await writeFileAsync(userPath+'/Text/copyright.xhtml', copyFile, 'utf8');

        let byForm = await readFileAsync(epubPath+ "/Styles/by.css", 'utf8');
        const byFile = byForm.replace(/넓이/gi,data.word||"5");
        await writeFileAsync(userPath+'/Styles/by.css', byFile, 'utf8');

        let tocForm = await readFileAsync(epubPath+ "/toc.ncx" , 'utf8');
        const tocFile = tocForm.replace(/무제/gi,data.title||"무제")
        await writeFileAsync(userPath+'/toc.ncx', tocFile, 'utf8');

        let contentForm = await readFileAsync(epubPath+ "/content.opf" , 'utf8');
        const contentFile = contentForm.replace(/무제/gi,data.title||"무제").replace(/미상/gi,player)
        await writeFileAsync(userPath+'/content.opf', contentFile, 'utf8');

        return {title: data.title||"무제", date:dateData, player: player }
    },

    

    getFile: async function (userUUID) {
        let zip = new require('node-zip')();
        const userPath = path.join(__dirname, "../../asset/trpg/file/", userUUID)
        const epubPath = path.join(__dirname, "../../asset/trpg/epub")

        zip.file('OEBPS/Fonts/ChosunilboNM.ttf', fs.readFileSync(epubPath+'/OEBPS/Fonts/ChosunilboNM.ttf'));
        zip.file('OEBPS/Fonts/KoPubWorld Dotum Bold.ttf', fs.readFileSync(epubPath+'/OEBPS/Fonts/KoPubWorld Dotum Bold.ttf'));
        zip.file('OEBPS/Fonts/KoPubWorld Dotum Light.ttf',  fs.readFileSync(epubPath+'/OEBPS/Fonts/KoPubWorld Dotum Light.ttf'));
        zip.file('OEBPS/Fonts/KoPubWorld Dotum Medium.ttf',  fs.readFileSync(epubPath+'/OEBPS/Fonts/KoPubWorld Dotum Medium.ttf'));
        //images
        zip.file('OEBPS/Images/cover.jpg', fs.readFileSync(userPath+'/Images/cover.jpg'));
        //style
        zip.file('OEBPS/Styles/style.css',  fs.readFileSync(epubPath+'/OEBPS/Styles/style.css'));
        zip.file('OEBPS/Styles/by.css', fs.readFileSync(userPath+'/Styles/by.css'));
        //Text
        zip.file('OEBPS/Text/cover.xhtml',  fs.readFileSync(epubPath+'/OEBPS/Text/cover.xhtml'));
        zip.file('OEBPS/Text/dobira.xhtml',  fs.readFileSync(epubPath+'/OEBPS/Text/dobira.xhtml'));
        zip.file('OEBPS/Text/copyright.xhtml', fs.readFileSync(userPath+'/Text/copyright.xhtml'));
        zip.file('OEBPS/Text/log.xhtml', fs.readFileSync(userPath+'/Text/log.xhtml'));
        //list
        zip.file('OEBPS/content.opf', fs.readFileSync(userPath+'/content.opf'));
        zip.file('OEBPS/toc.ncx', fs.readFileSync(userPath+'/toc.ncx'));
        //META
        zip.file('META-INF/container.xml',fs.readFileSync( epubPath+'/META-INF/container.xml'));
        zip.file('mimetype', fs.readFileSync(epubPath+'/mimetype'));

        const data = zip.generate({base64:false, compression:'DEFLATE'});
        return data;
    }
}
async function saveImageFIle(buffer,userPath){
    const coverImage = await Jimp.read(buffer);
    const cover =  coverImage.resize(1000, Jimp.AUTO).background(0xFFFFFFFF).quality(80);
    cover.write(userPath+"/Images/cover.jpg")
}

async function nullImageFile(data, userPath){

    const assetPath = path.join(__dirname, "../../asset/trpg")

    const cover = await Jimp.read(assetPath+ "/cover.jpg");
    const titleFont = await Jimp.loadFont(assetPath+'/font/bom.fnt');
    const subTitleFont = await Jimp.loadFont(assetPath+'/font/sans30.fnt');
    const infoFont = await Jimp.loadFont(assetPath+'/font/sans20.fnt');

    const {title, author, player} = data

    cover.print(titleFont, 60,60, String(title),800);
    cover.print(subTitleFont, 250,1070, String(title)); 
    cover.print(infoFont, 250,1110, String("w. " +author)); 
    cover.print(infoFont, 250,1150, String(player)); 
    cover.quality(80);
  
    cover.write(userPath+"/Images/cover.jpg")
}


module.exports = logService;