//split

let rangeInput = document.querySelector(".range-input input");
let rangeValue = document.querySelector(".value div");

if (rangeInput) {
  let start = parseFloat(rangeInput.min);
  let end = parseFloat(rangeInput.max);
  let step = parseFloat(rangeInput.step);

  for (let i = start; i <= end; i += step) {
     if(i == end && rangeInput.id=='desc')
      rangeValue.innerHTML += '<div>ALL</div>';
      
    else
    rangeValue.innerHTML += '<div>' + i + '</div>';
  }

  rangeInput.addEventListener("input", function () {
    let top = parseFloat(rangeInput.value - start) / step * -40;
    rangeValue.style.marginTop = top + "px";
  });

}

let rangeInputNight = document.querySelector(".range-input.shadow input");
let rangeValueNight = document.querySelector(".range-value.shadow div");

if (rangeInputNight) {
  let startNight = parseFloat(rangeInputNight.min);
  let endNight = parseFloat(rangeInputNight.max);
  let stepNight = parseFloat(rangeInputNight.step);

  for (let i = startNight; i <= endNight; i += stepNight) {
      rangeValueNight.innerHTML += '<div>' + i + '</div>';
  }

  rangeInputNight.addEventListener("input", function () {
    let top = parseFloat(rangeInputNight.value - startNight) / stepNight * -40;
    rangeValueNight.style.marginTop = top + "px";
  });

}

//complete


$(document).on("click", ".copy.desc-btn", function () {
  var t = document.createElement("textarea");
  document.body.appendChild(t);

  var descElement = document.getElementsByClassName("desc-element");
  let descText = descElement[$(".copy").index(this)].value;

  var descCmdElement = document.getElementsByName("cmd");
  let cmdIndex = descCmdElement[$(".copy").index(this)].selectedIndex;

  const cmdList = ['', '/desc ', '/emas " " ', '/as " " ']

  t.value = cmdList[cmdIndex] + descText;
  t.select();

  document.execCommand("copy");
  document.body.removeChild(t);
});



$(document).on("click", ".add", function () {
  var num = $(".add").index(this)
  $(".desc-item:eq(" + num + ")").after(`
  <div class="desc-item">
  <div class="edit">
      <div class="del btn desc-btn"><i class="fa-solid fa-xmark"></i></div>
      <div class="add btn desc-btn"><i class="fa-solid fa-plus"></i></div>
  </div>
  <div class="cmd-type">
  <select name="cmd">
  <option value="-">-</option>
  <option value="DESC" selected>DESC</option>
  <option value="EMAS">EMAS</option>
  <option value="AS">AS</option>
  </select>
</div>
  <div class="text script">
      <input type="text" class="desc-element box" rows="1" wrap="off" placeholder="추가할 스크립트를 적어주세요."></textarea>
      <div class="copy btn desc-btn copy-tippy"><i class="fa-solid fa-clipboard"></i></div>
  </div>
</div>
`)

tippy(document.getElementsByClassName('add')[num+1], {
  content: '입력창 생성 완료',
  placement: 'auto',
  offset: [55, 100],
  trigger: 'click',
  theme: 'desc',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true, onShow(instance) {
    setTimeout(function () { instance.hide() }, 1000);
  }
});

tippy(document.getElementsByClassName('del')[num+1], {
  content: '입력창 삭제 완료',
  placement: 'auto',
  offset: [0, 0],
  trigger: 'click',
  theme: 'desc',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true, onShow(instance) {
    setTimeout(function () { instance.hide() }, 1000);
  }
});

tippy(document.getElementsByClassName('copy')[num+1], {
  content: '복사 완료',
  placement: 'auto',
  offset: [0, 0],
  trigger: 'click',
  theme: 'desc',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true, onShow(instance) {
    setTimeout(function () { instance.hide() }, 1000);
  }
});


  let index = parseInt(num) + 1
  var $this = $("select:eq(" + index + ")")
    , numberOfOptions = $("select:eq(" + index + ")")
      .children('option').length;

  $this.addClass('select-hidden');
  $this.wrap('<div class="select"></div>');
  $this.after('<div class="select-styled"></div>');

  var $styledSelect = $this.next('div.select-styled');
  $styledSelect.text($this.children('option').eq(1).text());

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


})

$(document).on("click", ".del", function () {
  var num = $(".del").index(this)
  $(".desc-item:eq(" + num + ")").remove()
})


tippy('.add', {
  content: '입력창 생성 완료',
  placement: 'auto',
  offset: [55, 100],
  trigger: 'click',
  theme: 'desc',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true, onShow(instance) {
    setTimeout(function () { instance.hide() }, 1000);
  }
});

tippy('.del', {
  content: '입력창 삭제 완료',
  placement: 'auto',
  offset: [0, 0],
  trigger: 'click',
  theme: 'desc',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true, onShow(instance) {
    setTimeout(function () { instance.hide() }, 1000);
  }
});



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


function copy_macro(url,index) {
  var t = document.createElement("textarea");
  document.body.appendChild(t);

  let desc_cmd=""

  if($('#switch_'+index).is(':checked'))
  desc_cmd = "/desc "

  t.value = desc_cmd+ url;
  t.select(); 
  document.execCommand('copy');
  document.body.removeChild(t);
}
