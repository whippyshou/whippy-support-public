
const epubUtil = {

  preLog: function (logData) {
    return logData.replace(/<img [^>]+>/gi, "").replace(/<div class="spacer"((?!\/div).)+<\/div>/gi, "").replace(/<span class="by"((?!\/span).)+<\/span>/gi, replaceBy).replace(/<div class="avatar"((?!\/div).)+<\/div>/gi, "").replace(/data-messageid="[^"]+"/gi, "").replace(/message general you/gi, "general").replace(/message /gi, "").replace(/style="[^"]+"/gi, "").replace(/<div class="sheet-roll((?!div).)+<\/div>/gi,replaceTableRoll).replace(/"\s+>/gi,replaceSpace).replace(/title="((?!">).)+">/gi, ">").replace(/<span class="inlinerollresult[^\/]+<\/span>/gi,replaceRoll).replace(/<div class="rollresult((?!<div class="rolled">).)+<div class="rolled((?!\/div).)+<\/div>/gi,replaceRollResult).replace(/<\/div><div((?!span).)+<\/div>/gi,spanJoin).replace(/<span class="by">　<\/span>/gi, "").replace(/<span class="by"><\/span>/gi, "").replace(/<p>((?!<\/p>).)*<\/p>/gi,"").replace(/<br>/gi,"<br/>").replace(/ 　　/gi,"").replace(/private/gi,"general").replace(/<span class="by"[^<]+<\/span>/gi, replaceByTag).replace(/\.\.\./gi,"…").replace(/>&nbsp;/gi,">").replace(/<a href((?!<\/a>).)+<\/a>/gi,"").replace(/<div id="[^"]*" class="flyout"><\/div>/gi,"")
  }
}

function spanJoin(match){
  return match.replace(/<\/div><div class="general"/gi, "<br/")
}
  
function replaceBy(match){
  return match.replace(":</span>", "</span>")
}


function replaceByTag(match){
  return match.replace(/span/gi, "label")
}

function replaceSpace(match){
  return match.replace(/\s/gi,"");
}

function replaceTableRoll(match){
  return '<section class="rollTable">' + String(String(match.match(/<caption[^<]+</)).match(/>.+</)).replace(/>|</gi, "") +  '<section class="rollResult">' +match.match(/<tr((?!\/tr).)+<\/tr>/gi)[2].replace(/<[^>]+>/gi, "").replace("판정결과:", ": ") + '</section></section>'
}

function replaceRoll(match){
  return match.replace(/span/gi,"section")
}

function replaceRollResult(match){
  return '<div class="general">'+String(match.match(/<span class="by">((?!<\/span>).)+<\/span>/))+'<section class="rollTable">'+String(String(match.match(/<div class="formula">[^<]+<\/div>/)).match(/>.+</,"")).replace(/>|</gi, "")+ " = "+'<section class="rollResult">' +String(String(match.match(/<div class="rolled[^<]+<\/div>/)).match(/\d+/))+"</section></section>"
}


module.exports = epubUtil;

