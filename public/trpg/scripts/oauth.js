document.getElementById("banner-link").href = '/'



function getCodeMail() {
    $('#loading').addClass("show");
    $.ajax({
        url: '/oauth/code/reissue',
        async: true,
        dataType: 'json',
        type: 'POST',
        success: function (result) {
            if (result.code == 200) {
                $('#loading').removeClass("show");
                modal_close();
                window.onload = popup_message(`등록하신 이메일로 인증코드를 전송했습니다.`, "#a0c3dc")
            }
            else if (result.code == 401) {
              $('#loading').removeClass("show");
              modal_close();
                window.onload = popup_message("오류가 발생했습니다. 다시 한번 로그인을 진행해주세요.", "#a0c3dc")
            }
            else {
              $('#loading').removeClass("show");
              modal_close();
                window.onload = popup_message("잘못된 접근입니다.", "#a0c3dc")
            }
        }
    });
}


$('select').each(function () {
    var $this = $(this), numberOfOptions = $(this).children('option').length;
  
    $this.addClass('select-hidden');
    $this.wrap('<div class="select"></div>');
    $this.after('<div class="select-styled"></div>');
  
    var $styledSelect = $this.next('div.select-styled');
    $styledSelect.text($this.val());
  
  
    var $list = $('<ul />', {
      'class': 'select-options'
    }).insertAfter($styledSelect);
  
    for (var i = 0; i < numberOfOptions; i++) {
      $('<li />', {
        text: $this.children('option').eq(i).text(),
        rel: $this.children('option').eq(i).val()
      }).appendTo($list);
    }
  
    var $listItems = $list.children('li');
  
    $styledSelect.click(function (e) {
      e.stopPropagation();
      $('div.select-styled.active').not(this).each(function () {
        $(this).removeClass('active').next('ul.select-options').hide();
      });
      $(this).toggleClass('active').next('ul.select-options').toggle();
    });
  
    $listItems.click(function (e) {
      e.stopPropagation();
      $styledSelect.text($(this).text()).removeClass('active');
      $this.val($(this).attr('rel'));
      $list.hide();
    });
  
    $(document).click(function () {
      $styledSelect.removeClass('active');
      $list.hide();
    });
  
  });
  