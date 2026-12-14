
tippy('.handout-element.template-preview', {
  content: '클릭시 출력될 핸드아웃을 미리 확인할 수 있습니다.',
  offset: [0, 0],
  theme: 'handout',
  hideOnClick: true,
  animation: 'shift-away'
})


$(document).on("click", ".template-thumbnail", function () {
  handoutIndex = $(".template-thumbnail").index(this)
  modalShow();
})


let handoutIndex = -1;


$(document).on("click", ".delete", function () {
  var num = $(".delete").index(this)
  $(".handout-box:eq(" + num + ")").remove()
})




$(document).on("click", ".template-preview", function () {

  const previewIndex = $(".template-preview").index(this)
  const id = document.getElementById("template-id").value;

  const num = document.getElementsByClassName("handout-value")[previewIndex].value
  const title = document.getElementsByClassName("handout-title")[previewIndex].value
  const trigger = document.getElementsByClassName("handout-trigger")[previewIndex].value
  const desc = document.getElementsByClassName("handout-desc")[previewIndex].value


  $.ajax({
    url: '/handout/preview/' + id,
    async: true,
    dataType: 'json',
    type: 'get',
    data: { id: id, num: num },
    success: function (result) {
      if (result.code==200) {
        const template = result.form.replace("이름", title).replace("트리거", trigger).replace("내용", desc);

        let preview = document.getElementById('template-preview')
        preview.innerHTML = template;

        const modal = document.querySelector('#modal-preview');
        const body = document.querySelector('body');

        body.classList.add('modal-show')
        modal.classList.add('show')
      }
      else{
        window.onload = popup_message("에러가 발생했습니다. 다시 한번 확인해주세요", "#655c8a")
      }
    }
  });
})


function closewindow(src, value) {
  document.getElementsByClassName("handout-value")[handoutIndex].value = value;
  document.getElementsByClassName("template-thumbnail")[handoutIndex].src = src;
  modal_close();
}


$(document).on("click", "#modal-preview", function (event) {
  const body = document.querySelector('body');
  $(this).addClass('disappeear')

  setTimeout(() => {
    $(this).removeClass('disappeear')
    $(this).removeClass('show')
  }, 500);
  body.classList.remove('modal-show')
});




function SelectText(element) {
  var doc = document;
  if (doc.body.createTextRange) {
    var range = document.body.createTextRange();
    range.moveToElementText(element);
    range.select();
  } else if (window.getSelection) {
    var selection = window.getSelection();
    var range = document.createRange();
    range.selectNodeContents(element);
    selection.removeAllRanges();
    selection.addRange(range);
  }
}

$(document).on("click", ".template-info-list.title.btn", function () {

  var t = document.createElement("textarea");
  document.body.appendChild(t);

  var titleElement = document.getElementsByClassName("title-text");
  let titleText = titleElement[$(".template-info-list.title.btn").index(this)].innerText;

  t.value = titleText;
  t.select();

  document.execCommand("copy");
  document.body.removeChild(t);

});

$(document).on("click", ".template-form", function (e) {
  console.log($(this))
  $(this).attr("contenteditable", true);
  SelectText($(this).get(0));
  document.execCommand('copy');
  window.getSelection().removeAllRanges();
  $(this).removeAttr("contenteditable");

});


$(document).on("click", ".template-info-list.copy.btn", function () {

  $(this).parent().prev().attr("contenteditable", true);
  SelectText($(this).parent().prev().get(0));
  document.execCommand('copy');
  window.getSelection().removeAllRanges();
  $(this).parent().prev().removeAttr("contenteditable");

});



   
$(function () {
  $('.eyes').on('click', function () {
      $('.input-data.password').toggleClass('active');

      if ($('.input-data.password').hasClass('active') == true) {
          $(this).find('.fa-eye').attr('class', "fas fa-eye-slash")
          $('#password').attr('type', "text");

      }
      else {
          $(this).find('.fa-eye-slash').attr('class', "fas fa-eye")
          $('#password').attr('type', 'password');
      }
  });
});

$(function () {
  $('.eyes').on('click', function () {
    $('.input-data.password').toggleClass('active');

    if ($('.input-data.password').hasClass('active') == true) {
      $(this).find('.fa-eye').attr('class', "fas fa-eye-slash")
      $('#password').attr('type', "text");

    }
    else {
      $(this).find('.fa-eye-slash').attr('class', "fas fa-eye")
      $('#password').attr('type', 'password');
    }
  });
});
