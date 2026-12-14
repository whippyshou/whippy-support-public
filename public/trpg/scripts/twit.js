let rangeInput = document.querySelector(".range-input input");
let rangeValue = document.querySelector(".range-value div");

if (rangeInput) {

  let start = parseFloat(rangeInput.min);
  let end = parseFloat(rangeInput.max);
  let step = parseFloat(rangeInput.step);

  for (let i = start; i <= end; i += step) {
      rangeValue.innerHTML += '<div>' + i + '</div>';
  }

  rangeInput.addEventListener("input", function () {
    let top = parseFloat(rangeInput.value - start) / step * -40;
    rangeValue.style.marginTop = top + "px";
  });

}

let rangeInputNight = document.querySelector(".range-input.night input");
let rangeValueNight = document.querySelector(".range-value.night div");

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

let manualList = document.getElementsByClassName('manual')

for (el of manualList){
  tippy("#"+String(el.id), {
    allowHTML: true,
    content: '<p style="max-width:180px; margin:5px;">'+el.getAttribute("description")+'</p>',
    offset: [0, 0],
    theme: 'twit',
    arrow: true
  });
}



$('#location-text').keydown(function (e) {
  let content = $(this).val();
  if (content.length == 0 || content == '')
    $('#currentCnt').text('0');
  else {
    if (content.length < 151)
      $('#currentCnt').text(content.length)
    else
      $('#currentCnt').text('150')
  }
});




function set_dark_progress(){
  
  var box = document.getElementsByClassName("box")
  var modal = document.getElementsByClassName("modal-box")

  var link = document.getElementsByTagName("a")
  var text = document.getElementsByTagName("textarea")
  for(el of box){
    el.classList.add("dark");
  }

  for(el of modal){
    el.classList.add("dark");
    el.style.background = "black"
  }


  for(el of link){
    el.classList.add("dark-element");
  }

  for(el of text){
    el.classList.add("dark-element");
  }

}

function set_dark(){
  
  rangeValueNight.style.marginTop =  "0px";
  rangeValue.style.marginTop = "0px";

  var night = document.getElementById("night")
  var day = document.getElementById("day")
  var icon = document.getElementById("mode-icon")

  var box = document.getElementsByClassName("box")
  var link = document.getElementsByTagName("a")
  var text = document.getElementsByTagName("textarea")
  var modal = document.getElementsByClassName("modal-box")

  night.classList.add('active')
  day.classList.remove('active')
  icon.classList.add('active')

  for(el of modal){
    el.classList.add("dark");
    el.style.background = "black"
  }


  for(el of box){
    el.classList.add("dark");
  }

  for(el of link){
    el.classList.add("dark-element");
  }

  for(el of text){
    el.classList.add("dark-element");
  }

}

function remove_dark(){

  rangeValueNight.style.marginTop =  "0px";
  rangeValue.style.marginTop = "0px";

  var night = document.getElementById("night")
  var day = document.getElementById("day")
  var icon = document.getElementById("mode-icon")

  var box = document.getElementsByClassName("box")
  var link = document.getElementsByTagName("a")
  var text = document.getElementsByTagName("textarea")
  var modal = document.getElementsByClassName("modal-box")


  night.classList.remove('active')
  day.classList.add('active')
  icon.classList.remove('active')

  for(el of box){
    el.classList.remove("dark");
  }

  for(el of link){
    el.classList.remove("dark-element");
  }

  for(el of text){
    el.classList.remove("dark-element");
  }

  
  for(el of modal){
    el.classList.remove("dark");
    el.style.background = "white"
  }

}

$('#switch_dark').click(function (event) {
  var night = document.getElementById("night")
  var day = document.getElementById("day")
  var icon = document.getElementById("mode-icon")

  var box = document.getElementsByClassName("box")
  var link = document.getElementsByTagName("a")
  var text = document.getElementsByTagName("textarea")

  night.classList.toggle('active')
  day.classList.toggle('active')
  icon.classList.toggle('active')

  for(el of box){
    el.classList.toggle("dark");
  }

  for(el of link){
    el.classList.toggle("dark-element");
  }

  for(el of text){
    el.classList.toggle("dark-element");
  }
  
})

tippy('#twit-preview', {
  content: '링크의 트윗을 확인할 수 있습니다.',
  offset: [0, 0],
  theme: 'twit',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true
});


tippy('#remainicon', {
  content: '남은 트윗 갯수가 표기됩니다.',
  offset: [0, 0],
  theme: 'twit',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true
});


tippy('#delicon', {
  content: '삭제된 트윗 갯수가 표기됩니다.',
  offset: [0, 0],
  theme: 'twit',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true
});


tippy('#erroricon', {
  content: '오류로 처리되지 않은 트윗 갯수가 포함됩니다. 이는 이미 삭제된 중복 트윗 갯수를 포함합니다.',
  offset: [0, 0],
  theme: 'twit',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true
});


tippy('#passicon', {
  content: '조건에 부합해 삭제되지 않은 트윗 갯수가 표기됩니다.',
  offset: [0, 0],
  theme: 'twit',
  hideOnClick: true,
  animation: 'shift-away',
  arrow: true
});



function handler(result) {

  let delcnt = document.getElementById('delcnt');
  delcnt.innerText = result.data.cnt.delcnt;
  let errcnt = document.getElementById('errcnt');
  errcnt.innerText = result.data.cnt.errcnt;
  let passcnt = document.getElementById('passcnt');
  passcnt.innerText = result.data.cnt.passcnt;
  let remaincnt = document.getElementById('remaincnt');
  remaincnt.innerText = parseInt(result.data.cnt.allcnt) - parseInt(result.data.cnt.delcnt) - parseInt(result.data.cnt.passcnt) - parseInt(result.data.cnt.errcnt);

  let twit_flag = document.getElementById('twit-flag');
  twit_flag.innerText = result.data.twit_flag;

  let progress = document.getElementById('progress');
  progress.value = parseInt(result.data.cnt.delcnt) + parseInt(result.data.cnt.passcnt) + parseInt(result.data.cnt.errcnt);
  progress.max =  parseInt(result.data.cnt.allcnt);



  let percent = document.getElementById('percent');
  percent.innerText = parseInt(((parseInt(result.data.cnt.delcnt) + parseInt(result.data.cnt.passcnt) + parseInt(result.data.cnt.errcnt)) / parseInt(result.data.cnt.allcnt)) * 100) + "%"

  setTwitData(result.data)
}



function handlerGetData(result,cnt) {

  let remaincnt = document.getElementById('remaincnt');
  remaincnt.innerText = parseInt(result.data.cnt);

  let progress = document.getElementById('progress');
  progress.value = parseInt(result.data.cnt);

  let allcnt = document.getElementById('allcnt');
  allcnt.innerText = parseInt(result.data.cnt);

  let percent = document.getElementById('percent');
  let percentdata =  parseInt((parseInt(result.data.cnt)) / parseInt(cnt) * 100) ;
  percent.innerText = (percentdata>100? 100: percentdata) + "%"

}


function get_date(text) {
  const date = new Date(text)
  return date.toLocaleString('ko-KR')
}

function setTwitData(result) {

  let profile = document.getElementById('profile');
  profile.src = result.twitData.user.profile_image_url.replace('_normal','');

  let name = document.getElementById('name');
  name.innerText = result.twitData.user.name;
  let screen_name = document.getElementById('screen_name');
  screen_name.innerText = "@" + result.twitData.user.screen_name;
  let twit_text = document.getElementById('twit-text');
  twit_text.innerText = result.twitData.text;                               

  let protected = document.getElementById('protected')

  if(result.twitData.user.protected){
    protected.classList.add('show')
  }
  else{
    protected.classList.remove('show')
  }
  

  let rt_cnt = document.getElementById('rt-cnt');
  rt_cnt.innerText = result.twitData.retweet_count;

  let favo_cnt = document.getElementById('favo-cnt');
  favo_cnt.innerText = result.twitData.favorite_count;

  let created_at = document.getElementById('created-at');
  created_at.innerText = get_date(result.twitData.created_at)

}