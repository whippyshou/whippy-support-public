let msg_list = document.getElementsByClassName('roll-message')
let emas = document.getElementById('emas')
let desc = document.getElementById('desc')
let msg1st = document.getElementById('msg-first')
let msg2nd = document.getElementById('msg-last')



document.addEventListener('keydown', function (event) {
    if (event.keyCode === 13) {
        event.preventDefault();
        changeScript();
    };
}, true);


function changeScript() {

    let script = document.getElementById('input-text');
    for (element of msg_list) {
        if (script.value)
            element.innerText = script.value
    }
}



document.getElementById('all').addEventListener('input', function (e) {

    emas.style.display = 'block';
    emas.style.padding = '9px 11px 7px 11px';
    emas.style.margin = '-9px -11px -7px -46px'
    emas.style.borderRadius = 'unset';


    desc.style.display = 'block';
    desc.style.padding = '9px 11px 7px 11px';
    desc.style.margin = '-9px -11px -7px -16px'
    desc.style.borderRadius = 'unset';


    msg1st.style.display = 'block';
    msg1st.style.padding = '30px 11px 7px 46px';
    msg1st.style.margin = '-30px -11px -7px -46px'
    msg1st.style.borderRadius = 'unset';


    msg2nd.style.display = 'block';
    msg2nd.style.padding = '2px 11px 7px 46px';
    msg2nd.style.margin = '-2px -11px -7px -46px'
    msg2nd.style.borderRadius = 'unset';

})

document.getElementById('box').addEventListener('input', function (e) {
    emas.style.padding = '3px';
    emas.style.margin = 'unset'
    emas.style.borderRadius = 'unset';


    desc.style.padding = '3px';
    desc.style.margin = 'unset'
    desc.style.borderRadius = 'unset';


    msg1st.style.padding = '3px'
    msg1st.style.margin = 'unset'
    msg1st.style.borderRadius = 'unset';


    msg2nd.style.padding = '3px'
    msg2nd.style.margin = 'unset'
    msg2nd.style.borderRadius = 'unset';

    
emas.style.display = 'inline-block';
desc.style.display = 'inline-block';
msg1st.style.display = 'inline-block';
msg2nd.style.display = 'inline-block';




})

document.getElementById('round').addEventListener('input', function (e) {

    emas.style.padding = '3px 20px';
    emas.style.borderRadius = '100px';
    emas.style.margin = 'unset'


    desc.style.padding = '3px 20px';
    desc.style.borderRadius = '100px';
    desc.style.margin = 'unset'


    msg1st.style.borderRadius = '100px';
    msg1st.style.padding = '3px 20px';
    msg1st.style.margin = 'unset'


    msg2nd.style.borderRadius = '100px';
    msg2nd.style.padding = '3px 20px';
    msg2nd.style.margin = 'unset'

    
emas.style.display = 'inline-block';
desc.style.display = 'inline-block';
msg1st.style.display = 'inline-block';
msg2nd.style.display = 'inline-block';

})


function reset_setting(){
    document.getElementById('preview').innerHTML = `
    <div class="message emote"
        style="box-sizing: content-box; padding-left: 45px; padding-right: 10px; padding-bottom: 7px; background-color: rgb(245, 228, 211); position: relative; font-style: italic; font-weight: bold; text-align: center; color: rgb(101, 62, 16); font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; ">
        <div class="avatar" aria-hidden="true"
            style="box-sizing: content-box; position: absolute; top: 4px; left: 5px; width: 28px;"></div>
        <div class="spacer"
            style="box-sizing: content-box; background-color: rgb(240, 195, 146); height: 2px; margin-bottom: 7px; margin-left: -45px;">
        </div>


        <div id="emas" class="roll-message"
            style="text-decoration: none; line-height: normal; display: block; padding: 9px 11px 7px 11px; margin: -9px -11px -7px -46px;">
            하늘과 바람과 별과 시</div>


    </div>
    <div class="message desc"
        style="box-sizing: content-box; padding-left: 15px; padding-right: 10px; padding-bottom: 7px; background-color: rgb(241, 241, 241); position: relative; font-style: italic; font-weight: bold; text-align: center; color: rgb(64, 64, 64); font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
        <div class="spacer"
            style="box-sizing: content-box; background-color: rgb(225, 225, 225); height: 2px; margin-bottom: 7px; margin-left: -15px;">


        </div>
        <div id="desc" class="roll-message"
            style="text-decoration: none; display: block;   line-height: normal;  padding: 9px 11px 7px 11px; margin: -9px -11px -7px -16px;">
            죽는 날까지 하늘을 우러러 한 점 부끄럼이 없기를</div>


    </div>
    <div class="message general you"
        style="box-sizing: content-box; padding-left: 45px; padding-right: 10px; padding-bottom: 7px; background-color: rgb(211, 229, 245); position: relative; color: rgb(64, 64, 64); font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; ">
        <div class="spacer"
            style="box-sizing: content-box; background-color: rgb(177, 217, 250); height: 2px; margin-bottom: 7px; margin-left: -45px;">
        </div>
        <div class="avatar" aria-hidden="true"
            style="box-sizing: content-box; position: absolute; top: 4px; left: 5px; width: 28px;"><img
                src="/img/oauth/tmpProfile.jpg"
                style="box-sizing: content-box; border: 0px; vertical-align: middle; max-width: 28px; height: auto; max-height: 28px;">
        </div> <span class="by"
            style="box-sizing: content-box; font-weight: bold; position: relative; left: -5px;">서시:</span>



        <div id="msg-first" class="roll-message"
            style="text-decoration: none; padding: 30px 11px 7px 46px; ; display: block;   line-height: normal;  margin: -30px -11px -7px -46px;">
            그리고 나한테 주어진 길을 걸어가야겠다.</div>




    </div>
    <div class="message general you" 
        style="box-sizing: content-box; padding-left: 45px; padding-right: 10px; padding-bottom: 7px; background-color: rgb(211, 229, 245); position: relative; color: rgb(64, 64, 64); font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; ">


        <div id="msg-last" class="roll-message"
            style="text-decoration: none; padding: 2px 11px 7px 46px; display: block;  line-height: normal;  margin: -2px -11px -7px -46px;">
            오늘 밤에도 별이 바람에 스치운다.</div>


    </div>`

    modal_close();
}



document.getElementById('bordercolor').addEventListener('input', function (e) {
    for (element of msg_list) {
        element.style.border = '1px solid ' + this.value
    }
})

document.getElementById('bgcolor').addEventListener('input', function (e) {
    for (element of msg_list) {
        element.style.background = this.value
    }
})


document.getElementById('fontcolor').addEventListener('input', function (e) {
    for (element of msg_list) {
        element.style.color = this.value
    }
})


document.getElementById('init').addEventListener('input', function (e) {
    for (element of msg_list) {
        element.style.fontWeight = 'initial'
        element.style.fontStyle = 'initial';
    }
})

document.getElementById('bold').addEventListener('input', function (e) {
    for (element of msg_list) {
        element.style.fontWeight = 'bold';
    }
})

document.getElementById('italic').addEventListener('input', function (e) {
    for (element of msg_list) {
        element.style.fontWeight = 'unset'
        element.style.fontStyle = 'italic';
    }
})


document.getElementById('fontsize').addEventListener('input', function (e) {
    for (element of msg_list) {
        element.style.fontSize = this.value + 'px'
    }
})

document.getElementById('fontfamily').addEventListener('input', function (e) {
    for (element of msg_list) {
        if (this.checked)
            element.style.fontFamily = 'cursive'
        else
            element.style.fontFamily = 'unset'
    }
})



document.getElementById('textshadowsize').addEventListener('input', function (e) {
    for (element of msg_list) {
        element.style.textShadow = "0 0 " + this.value + 'px ' + document.getElementById('textshadowcolor').value
    }
})



document.getElementById('textshadowcolor').addEventListener('input', function (e) {
    for (element of msg_list) {
        element.style.textShadow = "0 0 " + document.getElementById('textshadowsize').value
            + 'px ' + this.value;
    }
})





tippy('#chat-preview', {
    content: '클릭시 대사를 적용할 수 있습니다.',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away',
    arrow: true
});



tippy('#all-label', {
    content: '채팅창의 전체 배경색을 변경합니다.',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});


tippy('#box-label', {
    content: '채팅창의 글자에 박스를 씌웁니다.',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});


tippy('#round-label', {
    content: '채팅창의 글자에 모서리가 둥근 박스를 씌웁니다.',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});


tippy('.emote', {
    content: 'EMAS',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});

tippy('.desc', {
    content: 'DESC',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});

tippy('#msg-first', {
    content: 'as-1',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});

tippy('#msg-last', {
    content: 'as-2',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});



tippy('#mecro-total', {
    content: '클릭시 ROLL20 액션 매크로에 사용할 수 있는 명령어를 복사할 수 있습니다.',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});


tippy('#mecro-as1', {
    content: '캐릭터 저널로 처음 채팅을 칠 때 사용하는 명령어입니다.',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});

tippy('#mecro-as2', {
    content: '최대 6번의 엔터 후 다시 저널의 이미지가 포함된 채팅이 올라옵니다.',
    offset: [0, 0],
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away'
});


tippy('.deco-copy>.deco.btn',{
    content: '복사 완료',
    offset: [0, 0],
    trigger: 'click',
    theme: 'desc',
    hideOnClick: true,
    animation: 'shift-away',
    arrow: true, onShow(instance) {
      setTimeout(function () { instance.hide() }, 1000);
    }
})

$(document).on("click", "#mecro-total", async function () {
    var t = document.createElement("textarea");
    document.body.appendChild(t);

    let style1 = change_hex(emas.getAttribute('style'));
    let style2 = change_hex(desc.getAttribute('style'));
    let style3 = change_hex(msg1st.getAttribute('style'));
    let style4 = change_hex(msg2nd.getAttribute('style'));

    t.value = '?{휘핑 CSS 매크로|EMAS,/emas " " |DESC,/desc |AS-1,""|AS-2,""}[?{대사|}](#"style="?{CSS 양식|EMAS, '+style1+'  |DESC, '+style2+' |AS-1,'+style3+'|AS-2,'+ style4+'})'
    t.select();

    document.execCommand("copy");
    document.body.removeChild(t);
});


$(document).on("click", "#mecro-emas", async function () {
    var t = document.createElement("textarea");
    document.body.appendChild(t);


    let text = emas.innerText;
    let style = change_hex(emas.getAttribute('style'));


    t.value = '/emas " " [' + text + '](#"style="' + style + ')'
    t.select();

    document.execCommand("copy");
    document.body.removeChild(t);
});



$(document).on("click", "#mecro-desc", async function () {
    var t = document.createElement("textarea");
    document.body.appendChild(t);


    let text = desc.innerText;
    let style = change_hex(desc.getAttribute('style'));



    t.value = '/desc [' + text + '](#"style="' + style + ')'
    t.select();

    document.execCommand("copy");
    document.body.removeChild(t);
});




$(document).on("click", "#mecro-as1", async function () {
    var t = document.createElement("textarea");
    document.body.appendChild(t);


    let text = msg1st.innerText;
    let style = change_hex(msg1st.getAttribute('style'));



    t.value = '[' + text + '](#"style="' + style + ')'
    t.select();

    document.execCommand("copy");
    document.body.removeChild(t);
});




$(document).on("click", "#mecro-as2", async function () {
    var t = document.createElement("textarea");
    document.body.appendChild(t);

    let text = msg2nd.innerText;
    let style = change_hex(msg2nd.getAttribute('style'));

    t.value = '[' + text + '](#"style="' + style + ')'
    t.select();

    document.execCommand("copy");
    document.body.removeChild(t);
});




function change_hex(text) {

    let list = text.match(/rgb[^)]+/gi);
    if (list) {
        for (var i = 0; i < list.length; i++) {
            text = text.replace(list[i] + ")", rgbToHex(list[i]))
        }
    }
    return text;
}


function rgbToHex(col) {
    if (col.charAt(0) == 'r') {
        col = col.replace('rgb(', '').replace(')', '').split(',');
        var r = parseInt(col[0], 10).toString(16);
        var g = parseInt(col[1], 10).toString(16);
        var b = parseInt(col[2], 10).toString(16);
        r = r.length == 1 ? '0' + r : r; g = g.length == 1 ? '0' + g : g; b = b.length == 1 ? '0' + b : b;
        var colHex = '#' + r + g + b;
        return colHex;
    }
}