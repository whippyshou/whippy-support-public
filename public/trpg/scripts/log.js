//split

let rangeInput = document.querySelector(".range-input input");
let rangeValue = document.querySelector(".value div");

if (rangeInput) {
  let start = parseFloat(rangeInput.min);
  let end = parseFloat(rangeInput.max);
  let step = parseFloat(rangeInput.step);

  for (let i = start; i <= end; i += step) {
    rangeValue.innerHTML += '<div>' + i + '</div>';
  }
  let top = parseFloat(rangeInput.value - start) / step * -40;
  rangeValue.style.marginTop = top + "px";
  rangeInput.addEventListener("input", function () {
    let top = parseFloat(rangeInput.value - start) / step * -40;
    rangeValue.style.marginTop = top + "px";
  });
}

var oEditors = [];

if (document.getElementById('log')) {
  nhn.husky.EZCreator.createInIFrame({
    oAppRef: oEditors,
    elPlaceHolder: "log",
    sSkinURI: "/se2/SmartEditor2Skin.html",
    fCreator: "createSEditor2"
  });

}

if (document.getElementById('filename')) {
  document.getElementById('cover').addEventListener('input', function (e) {
    const fileInput = document.getElementById("cover");
    const filebox = document.getElementById('filename');
    filebox.innerText = fileInput.files[0] ? fileInput.files[0].name : "표지 파일 없음"
  })

  document.getElementById('deleteCover').addEventListener('click', function (e) {
    const fileInput = document.getElementById("cover");
    fileInput.value = "";
    const filebox = document.getElementById('filename');
    filebox.innerText = "표지 파일 없음"
  })

}

tippy('.epub-btn.epub-preview', {
  content: '클릭시 제작할 epub 파일의 내용을 미리 확인할 수 있습니다.',
  offset: [0, 0],
  theme: 'tippy',
  hideOnClick: true,
  animation: 'shift-away'
})


tippy('.epub-btn.cover-upload', {
  content: 'epub 파일의 책표지를 업로드합니다.',
  offset: [0, 0],
  theme: 'tippy',
  hideOnClick: true,
  animation: 'shift-away'
})


tippy('#epub-download', {
  content: '클릭시 EPUB 파일을 다운로드 할 수 있습니다.',
  offset: [0, 0],
  theme: 'tippy',
  hideOnClick: true,
  animation: 'shift-away'
})


$(document).on("click", "#epub-download", function () {

  $('#loading').addClass("show");

  fetch('/log/epub/download/')
    .then(resp => resp.blob())
    .then(blob => {
      const title = document.getElementById("epub-title").innerText
      saveAs(blob, title + "__휘핑.epub")
      window.onload = popup_message("다운로드 완료", "#e3068c") 
    })
    .catch(() => { window.onload = popup_message("에러가 발생했습니다. 다시 한번 확인해주세요", "#e3068c") })
    .finally(() => { $('#loading').removeClass("show"); })

  $('#loading').addClass("show");

})





function getEpubPreviewLog(array) {

  let logData = ""
  for (log of array) {
    logData = logData + log.outerHTML
  }
  return logData
}

$(document).on("click", ".epub-btn.epub-preview", function () {
  oEditors.getById["log"].exec("UPDATE_CONTENTS_FIELD", []);
  let epubData = $("#epub").serializeArray();
  let logData = document.createElement('div');
  logData.innerHTML = epubData[7].value;
  let messageArray = Array.from(logData.getElementsByClassName('message'))
  epubData[7].value = getEpubPreviewLog(messageArray.slice(0, 30))

  $.ajax({
    url: '/log/epub/preview/',
    async: true,
    dataType: 'json',
    type: 'POST',
    data: epubData,
    success: function (result) {
      if (result.code == 200) {
        const wordLength = document.getElementById('edit-name').value;
        const logName = document.getElementById('edit-title').value || "무제"
        const coverFile = document.querySelector("#cover").files[0];
        const coverImage = coverFile ? URL.createObjectURL(coverFile) : '/example/cover_example.jpg'

        const coverHTML = '<img class="coverImage" src="' + coverImage + '">' +
          '<hr class="epub-hr">' +
          '<img class="coverImage dobira" src="' + coverImage + '">' +
          '<hr class="epub-hr">' 

        var styleSheets = document.styleSheets;
        styleSheets[styleSheets.length - 1].insertRule(
          `.by{
             min-width: `+ wordLength + `em; 
            width: `+ wordLength + `em;
          }`, styleSheets[styleSheets.length - 1].cssRules.length);

        let preview = document.getElementById('epub-preview')
        preview.innerHTML = coverHTML +
          '<h1 class="epub-title">' + logName + '</h1>'
          + result.preview + '<div class="preview-notice">미리보기 분량은 30줄까지 제공됩니다.</div>';

        const modal = document.querySelector('#modal-preview');
        const body = document.querySelector('body');

        body.classList.add('modal-show')
        modal.classList.add('show')
      }
      else {
        window.onload = popup_message("에러가 발생했습니다. 다시 한번 확인해주세요", "#e3068c")
      }
    }
  });
})
